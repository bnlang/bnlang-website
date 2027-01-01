# WebAssembly

Bnlang programs can be built as WebAssembly (`.wasm`) and run in a WebAssembly runtime
(wasmtime, Node) or in a web page. The target is `wasm32-wasi`:

- **wasm32**: the processor, WebAssembly's 32-bit instruction format (`usize` is 32 bits).
- **wasi**: the system, WASI (preview 1), the standard way a WebAssembly program prints,
  reads files, gets the time and exits. It plays the part Linux or Windows plays for a
  native program.

```
bnl run --target wasm32-wasi hello.bnl                # runs it (wasmtime, or Node)
bnl build --release --target wasm32-wasi hello.bnl    # hello.wasm
bnl test --target wasm32-wasi                         # the program's tests, in the runtime
```

## In a runtime (wasmtime, Node)

`bnl run` uses wasmtime if it is on the PATH, else Node (it writes a small runner script
next to the program and removes it afterwards). The `.wasm` file runs in any WASI preview 1
runtime:

```
wasmtime run --dir=. hello.wasm arg1 arg2
```

What works:

| | |
|---|---|
| `print`, `println`, `eprintln`, `io.readLine` | yes |
| `process.args()`, `process.exit(code)` | yes |
| `env.get`, `env.vars`, `env.set` | yes (`set` is kept by the program: WASI cannot change the runtime's) |
| `std.fs`: read, write, append, remove, rename, folders | inside the folder the runtime opened (`--dir=.`; `bnl run` opens the current folder) |
| `env.currentDir`, `env.setCurrentDir` | yes: kept by the program, `/` is the opened folder |
| `std.time`: `now`, `sleep`, `unixSeconds` | yes (time zones: UTC only) |
| `std.random` | yes (the runtime's generator) |
| `List`, `Map`, `string`, JSON, regex, compression, crypto, `async` | yes |
| `std.thread` | `spawn` panics: one thread |
| `std.net`, `std.http`, `std.tls` | no network |
| `Command` (other programs) | gives an error |

Node on Windows cannot list a folder's files (`fs.listDir`); wasmtime can.

A failed runtime check, or running out of the 1 MB stack, is a WebAssembly trap: `bnl run`
reports it and exits with 101. Under Node, what the program printed before still shows.

## In a web page

`bnl build -o site/app.wasm main.bnl` also writes **`site/app.js`**: the page's runner for
this program. A page loads it and starts the program:

```
site/
  app.wasm      the program
  app.js        its runner (made by bnl build)
  index.html    the page
```

### Calling between the page and the program

`extern "js"` functions connect the two:

```
// Without a body: the page gives it. Calling it is safe (no `unsafe`).
extern "js" function setText(id: &str, text: &str)
extern "js" function now(): f64

// With a body: the program's, for the page to call. Exported under its own name.
extern "js" function clicked(name: &str): u32 {
    setText("count", "{name} clicked")
    return 1
}

function main() {
    setText("title", "Hello from Bnlang")
}
```

```html
<script src="app.js"></script>
<script>
  bnl.start({
    print: (line, isError) => console.log(line),   // println, eprintln
    page: {                                         // the program's `extern "js"` without a body
      setText(id, text) { document.getElementById(id).textContent = text; },
      now: () => Date.now(),
    },
  }).then((app) => {                                // main has run
    document.getElementById("button").onclick = () => app.clicked("Rahim");
  });
</script>
```

`bnl.start` loads `app.wasm`, runs `main`, and gives `app`, with one JavaScript function for
each `extern "js"` function with a body.

### Types between Bnlang and JavaScript

| Bnlang | JavaScript |
|---|---|
| `&str` | string |
| `&[]u8` | `Uint8Array` (a copy, when the program passes it to the page) |
| `bool` | `true` / `false` |
| `i64`, `u64` | BigInt |
| `u32`, `usize` | number (0 to 4294967295) |
| other integers, `f32`, `f64` | number |

Text and bytes can be parameters both ways. Results are numbers or `bool`; a page function
that has text for the program gives it back by calling one of the program's functions.

Text going into the program is written straight into memory the runner keeps for it, with no
allocation per call. A call with a short string costs about 0.2 µs, one with numbers about
0.1 µs.

### Options of `bnl.start`

| Option | |
|---|---|
| `print(line, isError)` | Where `println` (false) and `eprintln` / panics (true) go. Default: the console. |
| `page` | The page's functions, by name. |
| `args` | `process.args()` (default: the file's name). |
| `wasm` | Another URL for the `.wasm`, or its bytes (an `ArrayBuffer`). |

`app.exports` gives the raw WebAssembly exports.

### When the program stops

A panic (or `process.exit`) inside a call is printed through `print`, and the program is
marked stopped: its state may be half-changed, so calling it again throws "the program
stopped: load it again". Reload the page (or `bnl.start` again) to start over.

### What a page cannot do

No files, no sleeping (`time.sleep` returns at once), no threads, no network from the program
itself (call the page's `fetch` through an `extern "js"` function instead).

Browsers do not load `.wasm` files from a `file://` address: serve the folder over HTTP
(`npx serve site`, or any web server).

## An example

```
// main.bnl: counts words as the user types
extern "js" function setText(id: &str, text: &str)

extern "js" function analyze(input: &str) {
    var words: u32 = 0
    var inWord = false
    for b in input.bytes() {
        let space = b == ' ' as u8 || b == '\n' as u8
        if !space && !inWord { words += 1 }
        inWord = !space
    }
    setText("words", "{words} words")
}

function main() {
    setText("status", "ready")
}
```

```html
<!-- site/index.html -->
<p id="status">loading...</p>
<textarea id="input"></textarea>
<p id="words"></p>
<script src="app.js"></script>
<script>
  bnl.start({
    page: { setText(id, text) { document.getElementById(id).textContent = text; } },
  }).then((app) => {
    const input = document.getElementById("input");
    input.oninput = () => app.analyze(input.value);
  });
</script>
```

```
bnl build --release --target wasm32-wasi -o site/app.wasm main.bnl
npx serve site
```

## How it works

- The compiler's WebAssembly code generator (LLVM's, in bnl-backend 23.1.7-3 or later) makes
  the code; LLD's wasm linker links it. The stack (1 MB) is first in memory, so running out of
  it traps instead of overwriting data; the heap comes after the program's data and grows
  with `memory.grow` (1 MB at a time or more).
- The program's start is `_start`: it runs `main` and exits with its code (WASI's
  `proc_exit`).
- The library's WASI parts are `@os("wasi")` (std/wasi.bnl has WASI's functions). Code for
  WebAssembly only can use `@os("wasi")` or `@arch("wasm32")`.
- `extern "js"` without a body is imported from the module `env` (another with
  `@link("name")`); text is two parameters, its address and its length. With a body, the
  function is exported. The runner (`app.js`) converts both ways from the table of these
  functions the compiler writes into it.
- The program also exports `memory`, `bnl_alloc` / `bnl_free` (memory for text from the
  page), `bnl_flush` (what `print` kept) and `__stack_pointer` (reset after a trap).
