# Programs and the bnl tool

How a program is laid out (files, modules, imports), and what `bnl` does with it: build,
run, test, debug, other systems. Packages: [packages.md](packages.md); C: [ffi.md](ffi.md).

## A program

The smallest program is one file with a `main` function:

```
function main() {
    println("Hello")
}
```

```
bnl run hello.bnl              # build and run
bnl build hello.bnl            # hello.exe (Windows) or hello
bnl build --release hello.bnl  # optimized
bnl build --release --cpu native hello.bnl  # also with this computer's newest instructions
bnl build --debug hello.bnl    # with debug info, for a debugger
bnl check hello.bnl            # only check for errors
```

A program is made for any processor of its target (64-bit x86 from 2003 on, any 64-bit ARM).
`--cpu` makes it for a newer one, so LLVM can use its instructions (AVX2 for math loops, for
example): `native` for this computer's, or a name such as `x86-64-v3` (x86 from about 2015:
AVX2), `znver3`, `cortex-a76`, `apple-m2` (bnl lists the names it knows when given another). Such a program may
not start on an older processor.

`--debug` adds what a debugger needs: breakpoints, stepping, the call stack, and the values of
variables and parameters (structs with their fields, enums as `Square(side: 2.5)`, `T?` as the
value or `null`, `string` as its text, `List` and `Map` as their items). The program runs the
same, as fast and in the same memory. Stepping into a library function shows its source (bnl
writes the library files used to its cache folder). On Windows a panic then also prints where
it was called from:

```
panic: index out of bounds at main.bnl:6:12
  in itemAt (main.bnl:6)
  called from total (main.bnl:11)
  called from main (main.bnl:26)
```

The debug info is a file next to the program on Windows (`hello.pdb`), `hello.o` on macOS, and
inside the program on Linux. In VS Code, F5 with the Bnlang extension builds with `--debug` and
starts the debugger.

A crash outside the checks (running out of stack, or a bad address in `unsafe` code or a C
library) stops the program as a panic does, on Windows and Linux: what it printed is still
written, then `panic: stack overflow (...)` or `panic: invalid memory access (...)`, exit code
101. Every thread's stack ends in a guard, and a function with big locals touches its stack
page by page, so running out of stack is always caught. Linux programs on x86-64 and ARM64 are
loaded at a different address each run (PIE), which makes attacks on memory bugs harder.

`main` takes no parameters. It returns nothing, an `i32` (the program's exit code), `!` or
`i32!` (if it may fail: the error is printed and the exit code is 1).

## A program in a folder

`bnl new` makes a folder for a program:

```
bnl new hello
```

```
hello/
  bnl.toml       the program's name, version and dependencies
  main.bnl       where it starts
  .gitignore
```

Inside the folder, `bnl run`, `bnl build` and `bnl test` need no file name: they use
`main.bnl`.

A bigger program splits into more files next to `main.bnl`, and folders for groups of them:

```
shop/
  bnl.toml
  main.bnl
  cart.bnl              import app.cart
  prices.bnl            import app.prices
  store/
    stock.bnl           import app.store.stock
    orders.bnl          import app.store.orders
```

## Modules

Each `.bnl` file is a module. `app` is the folder of the main file: `import app.cart` is
`cart.bnl` next to it, and each `.` after that is a folder (`app.store.stock` is
`store/stock.bnl`). It does not matter which folder `bnl` is run from.

```
import app.cart                        // then: cart.Cart, cart.total(...)
import app.cart { Cart, total }        // or the names themselves: Cart, total(...)
import app.cart { Cart as Basket }     // a name of your own
import app.store.stock
import "./tools/format.bnl" as fmt     // a file by its path, relative to this file
```

Each import names one module; there is no import of "everything". What a file uses from
another is always visible at its top.

## Public and private

Everything in a file is private to that file unless it is marked `public`:

```
// cart.bnl
public struct Cart {
    public items: List[Item]     // other files can read and change it
    count: u32                   // only this file

    public function new(): Cart { ... }
    function recount(mut self) { ... }        // only this file
}

public function total(c: &Cart): u32 { ... }
public const MAX_ITEMS = 100
public type Prices = Map[string, u32]
```

`public import` passes a name on: a file that imports this one gets it too.

## The library

The library is part of `bnl` itself (nothing to install). It has three parts:

| Part | | Examples |
|---|---|---|
| `core` | works everywhere, microcontrollers too | `core.text`, `core.math`, `core.json`, `core.crypto.sha256` |
| `alloc` | needs memory from the heap | `alloc.list`, `alloc.map`, `alloc.string`, `alloc.box` |
| `std` | needs an operating system | `std.fs`, `std.net`, `std.http`, `std.process`, `std.time` |

```
import std.fs
import alloc.list { List }
import core.text
```

The prelude (`print`, `println`, `string`, `Error`, ...) is in every program without an
import: see [builtins.md](builtins.md). How the layers fit: [foundation.md](foundation.md).

## Program details (bnl.toml)

```
[package]
name = "shop"
version = "1.2.0"
description = "A small shop"
company = "My Company"
copyright = "Copyright (C) 2026 My Company"
icon = "assets/shop.ico"        # Windows: the program's icon
```

On Windows these go into the program's file properties.

## Tests

A function marked `@test` is a test. `bnl test` runs every test of the program:

```
function add(a: i32, b: i32): i32 { return a + b }

@test
function addsNumbers() {
    assert(add(2, 3) == 5)
    assert(add(-1, 1) == 0)
}

@test
function readsConfig(): ! {          // a test may fail with an error too
    let text = fs.readFile("config.txt")?
    assert(text.len() > 0)
}
```

```
bnl test                  # all tests
bnl test --release        # optimized
```

A test passes when it returns without a panic or an error. `assert` stops the test and says
where and what failed.

## Other systems

The same source builds for another system with `--target`:

```
bnl build --target x86_64-linux main.bnl
bnl build --target arm64-linux main.bnl     # 64-bit ARM Linux: Raspberry Pi 4/5, ARM servers
bnl build --target arm64-macos main.bnl
bnl build --target thumbv7em-none --flash 0x08000000:512K --ram 0x20000000:128K blinky.bnl
bnl build --target rp2040 blink.bnl         # blink.uf2, for the Raspberry Pi Pico (the rp package's chip)
```

`@os("windows")`, `@arch("x86_64")` and `@chip("rp2040")` before a declaration keep it to one system
([syntax.md](syntax.md#attributes)).

A Linux program needs nothing installed on the computer it runs on (no C library, unless it
links one). `bnl run` and `bnl test` run an `arm64-linux` program on an x86-64 Linux computer
through QEMU's user mode, when `qemu-aarch64` is installed (`sudo apt install qemu-user`; with
`libc6-arm64-cross` too for programs that link a C library).

## The commands

| Command | |
|---|---|
| `bnl new NAME` | a folder with `bnl.toml`, `main.bnl` (with a test), `.gitignore` |
| `bnl run [file] [-- args]` | build and run (no file: `main.bnl`) |
| `bnl build [file]` | build: `-o PATH`, `--release`, `--debug`, `--target`, `--cpu`, `--emit` |
| `bnl test [name]` | the `@test` functions, each in its own process |
| `bnl check [file]` | errors only, no code (`--message-format=json`: one line of JSON per message, for editors; `--stdin-file F`: the text of file F comes from standard input, an editor's unsaved text) |
| `bnl add URL[@version]`, `bnl add FOLDER` | use a package ([packages.md](packages.md)) |
| `bnl update [name]`, `bnl fetch` | newer versions; download only |
| `bnl bind header.h` | Bnlang declarations from a C header ([ffi.md](ffi.md)) |
| `bnl fmt [files]` | lays the code out the standard way (indentation, spaces, blank lines); prints one file, `--write` changes the files, `--check` lists those not formatted (exit code 1, for CI). Each line stays a line, comments stay, and a file with syntax errors is left alone |
| `bnl translate --to bn [files]` | the keywords and library names in Bangla (`--to en`: English); prints it, `--write` changes the files ([keywords.md](keywords.md#translating-a-file)) |
| `bnl tokens`, `bnl ast` | the tokens, the syntax tree (for tools and compiler work) |

`--emit` takes `exe` (default), `obj`, `asm`, `llvm-ir`, `dll`, `lib`. `bnl --help` lists
every option.

The targets: `x86_64-windows`, `x86-windows`, `x86_64-linux`, `x86-linux`, `arm64-linux`,
`arm64-macos`, `x86_64-macos`, `wasm32-wasi` ([webassembly.md](webassembly.md)), the
microcontroller families and chips from packages ([microcontrollers.md](microcontrollers.md)).
