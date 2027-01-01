# Packages

A package is a folder of `.bnl` files that other programs import, from a git repository or a
folder on this computer. This page is about using them and making your own.

## Using a package

```
bnl add https://github.com/bnlang/websocket        # the newest version
bnl add https://github.com/bnlang/rp@0.3           # 0.3.x
bnl add ../shapes                                      # a folder
bnl add ws --git https://github.com/bnlang/websocket    # under a name of your own
```

The name comes from the package's own `bnl.toml` (`[package] name`); without one, from the
end of the URL or folder (`bnl-shapes.git` is `shapes`). That writes `bnl.toml`:

```toml
[dependencies]
websocket = { git = "https://github.com/bnlang/websocket", version = "0.2" }
shapes = { path = "../shapes" }
```

```
import websocket.ws         // ws.bnl of the package websocket
import shapes.area { square }
```

- **Versions** are the repository's git tags (`v0.3.1`). `"0.3"` allows 0.3.0 up to, not
  with, 0.4.0; `"1.2"` allows up to 2.0.0; `"=1.2.3"` only that one.
- **`bnl.lock`** records the exact version, commit and SHA-256 of each package. Keep it in git:
  every build then uses the same files. `bnl update [name]` moves to the newest allowed.
- `bnl build` downloads what is missing (with the system's git, so private repositories work).
  `bnl fetch` only downloads; `--offline` never downloads; `--locked` stops if `bnl.lock`
  would change. The cache: `%LOCALAPPDATA%\bnl`, `~/.cache/bnl`, `~/Library/Caches/bnl`, or
  `$BNL_HOME`.

## Making one

```
greet/
  bnl.toml            [package] name, version, description; its own [dependencies]
  hello.bnl           import greet.hello
  format/
    names.bnl         import greet.format.names
  tests.bnl           @test functions:  bnl test tests.bnl
  examples/
    basic/            a program that uses the package (its own bnl.toml)
  README.md
  LICENSE
```

```toml
[package]
name = "greet"
version = "0.1.0"
description = "Greetings in English and Bangla"
```

- No `main` is needed: a package is imported, not run.
- Inside the package, `app` is the package's own folder: `hello.bnl` imports
  `app.format.names`. Users import it as `greet.format.names`.
- Only `public` declarations are visible to users. Keep helpers private, so you can change
  them later without breaking anyone.
- `public import` passes a name on: `hello.bnl` can offer `names.Person` as its own.

### Tests and examples

```
// tests.bnl
import app.hello

@test
function saysHello() {
    assert(hello.greet("Mina") == "Hello, Mina")
}
```

```
bnl test tests.bnl
```

An example uses the package by path, so it always builds against the code next to it:

```toml
# examples/basic/bnl.toml
[package]
name = "basic"
version = "0.1.0"

[dependencies]
greet = { path = "../.." }
```

### Publishing

1. Push the folder to a git repository.
2. Tag a version: `git tag v0.1.0`, `git push --tags`.
3. Users `bnl add <url>`: the `name` in your `bnl.toml` is the name they import.

A tag is never moved after others use it: a fix is a new version (`v0.1.1`). Change the
middle number (`0.2.0`) when a change can break users' code.

## Making it portable

A package that imports only `core` and `alloc` works on every target: Windows, Linux, macOS,
WebAssembly and microcontrollers. See [foundation.md](foundation.md).

- Take a `Reader` / `Writer` instead of opening files or sockets yourself.
- Return `T!` with an `ErrorKind`, never stop the program for a bad input.
- Keep OS-only parts apart (a file of their own, or `@os("windows")` / `@os("none")` on what
  differs), so the rest still builds for a chip.
- A chip package adds `chips/NAME.chip`: see [microcontrollers.md](microcontrollers.md).
- A package that wraps a C library: see [ffi.md](ffi.md).
