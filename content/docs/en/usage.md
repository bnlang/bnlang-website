# Usage

How to install Bnlang, make a program, and run it.

## Install

Download Bnlang for your system from the download page and unpack it. You get three files:
`bnl` (the compiler) and two files it uses (`bnl-backend` and `bnl-ld`). Keep them together
in one folder and add the folder to your `PATH`. Check it:

```
bnl --version
```

## Run a file

Write a program in a file ending in `.bnl`:

```
function main() {
    println("Hello")
}
```

Then:

```
bnl run hello.bnl        # build and run
bnl build hello.bnl      # make hello.exe (Windows) or hello
bnl check hello.bnl      # only look for errors
```

`bnl build --release` makes an optimized program, for when you give it to others. The
program needs nothing else to run: not `bnl`, not any library.

## A program in a folder

`bnl new` makes a folder for a program:

```
bnl new hello
cd hello
bnl run
```

```
hello/
  bnl.toml       the program's name, version and the packages it uses
  main.bnl       where it starts
  .gitignore
```

Inside the folder, `bnl run`, `bnl build` and `bnl test` need no file name: they use
`main.bnl`. A bigger program puts more files next to `main.bnl`; each file is a module that
others `import`.

## The `main` function

A program starts at `main`. It takes no parameters, and returns nothing, an `i32` (the
program's exit code), or `!` when it may fail:

```
import std.fs

function main(): ! {
    let text = fs.readFile("notes.txt")?
    println(text)
}
```

If `main` fails, bnl prints the error and the exit code is 1.

## Arguments

Words after `--` go to the program:

```
bnl run main.bnl -- one two
```

## Building for other systems

`--target` builds for another system, from any computer:

```
bnl build --target x86_64-linux main.bnl
bnl build --target arm64-macos main.bnl
bnl build --target wasm32-wasi main.bnl
```

## Editor

The Bnlang extension for VS Code shows errors as you type, suggests names in English and
Bangla, formats the code, runs tests and debugs programs.
