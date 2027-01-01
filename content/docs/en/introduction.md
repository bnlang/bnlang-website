# Introduction

Bnlang is a programming language you can write in Bangla, in English, or in both. It
compiles your code to a native program: fast, small, and memory-safe without a garbage
collector.

## A first program

```
function main() {
    println("Hello, world!")
}
```

The same program in Bangla:

```
ফাংশন main() {
    লাইনলিখুন("Hello, world!")
}
```

Both are the same program. Every keyword and every name of the library has an English and a
Bangla spelling, and a file may use either, or mix them. `bnl translate` turns a file into
the other language.

## What Bnlang is like

- **Compiled.** `bnl build` makes an executable that runs on its own, with nothing else to
  install. Programs start at once and run at the speed of the machine.
- **Memory-safe.** Every value has one owner, and the compiler checks how values are
  shared and changed. Using freed memory, reading past the end of a list or sharing data
  between threads without a lock are caught, mostly while compiling.
- **No garbage collector.** Memory is given back when its owner goes away, at a known
  point, so there are no pauses.
- **Errors are values.** A function that may fail says so in its type (`i32!`), and the
  caller decides: pass the error on with `?`, or handle it with `or`.
- **Many systems.** Windows, Linux and macOS; WebAssembly; and microcontrollers such as the
  Raspberry Pi Pico, STM32, ESP32-C3 and Arduino Uno. One `bnl` builds for all of them.
- **One tool.** `bnl` builds, runs, tests, formats and translates your code, and fetches
  packages.

## A slightly bigger program

```
// The grade for each score
function grade(score: int): &str {
    if score >= 80 { return "A+" }
    if score >= 60 { return "B" }
    return "C"
}

function main() {
    let scores = [85, 72, 50]
    for score in scores {
        println("{score}: {grade(score)}")
    }
}
```

```
85: A+
72: B
50: C
```

## Where to go next

- [Usage](usage.md): install Bnlang, make a program and run it.
- [Examples](examples.md): small complete programs.
- [Keywords](keywords.md): every keyword, in English and Bangla.
- [Operators](operators.md): `+`, `==`, `&&`, `..` and the rest.
