# The foundation

What Bnlang gives you to build on: the library's layers, the interfaces everything shares,
and the hooks the compiler leaves open. Read this before writing a library or a package.

## The layers

```
 std     needs an operating system     files, net, http, tls, threads, processes, time
  |
 alloc   needs a heap                  List, Map, string, Box, sort
  |
 core    needs nothing                 text, math, bytes, io, json, regex, crypto, x509, tls
```

- **`core`** works everywhere: on every OS, in WebAssembly and on a microcontroller with a few
  KB of RAM. It never allocates unless you hand it a `List` to fill.
- **`alloc`** adds heap memory. Microcontrollers have it too (the RAM between the variables and
  the stack).
- **`std`** talks to the operating system (Windows, Linux, macOS; WASI for part of it).
- **The prelude** (`print`, `println`, `string`, `List`, `Map`, `Error`, `error(...)`) is in
  every file without an import: see [builtins.md](builtins.md).

**The rule for a library:** depend on the lowest layer that does the job. A parser, a protocol
or a driver written on `core` + `alloc` runs on every target; put the part that needs the OS
(opening the socket, reading the file) in a thin layer on top, or leave it to the caller.

The library itself follows this rule. `core.tls` is TLS without any input or output: it takes
the bytes that came and gives the bytes to send. `std.tls` joins it to a `TcpStream`. The same
`core.tls` could run over a serial line on a chip.

## Interfaces everything shares

### Reader and Writer (`core.io`)

```
public interface Reader { function read(mut self, buffer: &mut []u8): usize! }
public interface Writer { function write(mut self, data: &[]u8): usize!  function flush(mut self): ! }
```

Files, the console, `bytes.Buffer`, `TcpStream`, `LocalStream`, `TlsStream`, a child
process's pipes, an HTTP request body and a streamed HTTP response are all Readers and/or
Writers. Write your code against `R: Reader`, and it works on all of them:

```
import core.io { Reader, BufferedReader }

public function countLines[R: Reader](input: R): usize! {
    var lines = BufferedReader.new(input)
    var line = string.new()
    var n: usize = 0
    while lines.readLine(&mut line)? { n += 1 }
    return n
}

countLines(File.open("notes.txt")?)?          // a file
countLines(TcpStream.connect("host:7")?)?     // a socket, the same code
```

Helpers on any Reader/Writer: `readAll`, `readText`, `readExact`, `writeAll`, `writeText`,
`copy`, `BufferedReader` (`readLine`, `readUntil`), `BufferedWriter`.

### Errors (`Error`, `ErrorKind`)

A function that can fail returns `T!`. Give errors a kind, so callers can decide without
reading the message:

```
return error(Error.of(ErrorKind.InvalidData, "line {n}: expected a number"))

let text = fs.readFile(path) or err {
    if err.is(ErrorKind.NotFound) { return defaults() }
    return error(err)
}
let more = fs.readFile(other).context("reading {other}")?   // adds where it happened
```

The kinds the library uses: `NotFound`, `PermissionDenied`, `InvalidInput`, `InvalidData`,
`AlreadyExists`, `UnexpectedEnd`, `TimedOut`, `ConnectionRefused`, `ConnectionReset`,
`BrokenPipe`, `HostNotFound`, `Unsupported`, `Other`, ... Use the same ones in your library.

### Display

Every type can be put in a string (`"{value}"`). Implement `Display` to choose the text.

### Handler and Next (`std.http`)

The HTTP server takes any `Handler`; a `Router` is one. Middleware is a function
`function(&mut Request, &Next): Response!`. That is the place for sessions, cookies, logins,
CORS or logging, as a package:

```
// a package "session": a cookie that names the visitor
public function sessions(req: &mut Request, next: &Next): Response! {
    let id = cookieOf(req, "sid") or { newId() }
    req.setLocal("session", id.text())
    var res = next.run(req)?
    res.headers.add("Set-Cookie", "sid={id}; HttpOnly; Path=/")
    return res
}

// a program using it
r.use(session.sessions)
```

A view engine is a function from a template and values to a `Response.html(...)`; it needs
nothing from the server.

## Hooks the compiler leaves open

| Hook | What it is for |
|---|---|
| `@export("name")` | a function others call by that name: C, the linker, the library's hooks |
| `bnl_console_write` | where `print` goes on a chip (a UART, USB) |
| `bnl_random_fill` | where `std.random` gets bytes on a chip |
| `bnl_chip_start` | chip start-up code, before the variables are set up |
| `chips/NAME.chip` | a chip, in a package: `--target NAME` works for programs that use it |
| `@link("lib")`, `extern "C"` | a C library ([ffi.md](ffi.md)) |
| `extern "js"` | functions between a WebAssembly program and its page ([webassembly.md](webassembly.md)) |
| `@os`, `@arch`, `@chip` | a declaration for one system only |

## What to build where

| You want | Build on | As |
|---|---|---|
| a file format, a protocol, a parser | `core` (+ `alloc`), Reader/Writer | a package, works everywhere |
| a sensor or display driver | `core.mem` registers, or an I2C/SPI interface you define | a package |
| a chip | a chip file + `regs`, `gpio`, `uart` | a package ([microcontrollers.md](microcontrollers.md)) |
| a database driver | `std.net` (or `LocalStream`), `core.crypto` for logins | a package |
| web sessions, cookies, templates | `Router` middleware, `Request.locals` | a package |
| a C library from Bnlang | `bnl bind` + a safe wrapper | a package ([ffi.md](ffi.md)) |
| a Bnlang library for other languages | `@export`, `--emit dll` | a `.dll`/`.so` + `.h` |

How to make and publish a package: [packages.md](packages.md).
