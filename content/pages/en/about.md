# About Bnlang

Bnlang (Bangla Programming Language) is a compiled programming language you can write in Bangla,
in English, or in both. It lets people who think in Bangla learn and write programs in their own
language, and the programs they write are fast and safe.

## Why Bnlang

Most people who learn to program have to learn it in a second language. Bnlang gives every
keyword and every name in its library a Bangla spelling, so a first program can be written
entirely in Bangla.

Nothing is lost by starting in Bangla. One command, bnl translate, turns a program into English
and back, and one file may mix both. The same compiler, the same library and the same speed
serve both languages.

## What it stands for

- **Your own language.** Every keyword, attribute and library name has an English and a Bangla spelling. The documentation comes in both.
- **Fast programs.** Bnlang compiles to native machine code. There is no garbage collector and no runtime to install, so programs start at once and stay small.
- **Safe by default.** Every value has one owner. The compiler checks memory use, null and errors before the program runs, so whole kinds of crashes never happen.
- **One download.** The compiler, the build tool, the formatter, the test runner and the package manager are one program, bnl. Nothing else needs to be installed.

## How it is made

Bnlang is built with Bnlang.

- **A compiler written in Bnlang.** The compiler, bnl, is written in Bnlang itself. Each release is built by the release before it.
- **A library written in Bnlang.** The library (core, alloc and std) is Bnlang code too: text, lists and maps, files, networking, HTTP, TLS, JSON, threads and more.
- **LLVM and LLD inside.** Machine code is made with LLVM and linked with LLD. Both come inside the download, for every system and every target.
- **From computers to chips.** One compiler builds for Windows, Linux, macOS, WebAssembly and eight microcontroller families, from Windows, Linux or macOS.

## Open source

Bnlang is free and open source. The compiler and its library are under the MIT license or the
Apache License 2.0, as you choose. Read the code, report a problem, suggest an idea or send a
change on GitHub.

- [bnl](https://github.com/bnlang/bnl): the compiler and its library
- [bnlang-website](https://github.com/bnlang/bnlang-website): this website and the documentation
- [bnl-vscode](https://github.com/bnlang/bnl-vscode): the editor extension

## Who makes it

Bnlang is made by [Mamun](https://github.com/zobayerhossainmamun), with help from everyone who
reports problems, tries things out, writes packages and tells others about it. If you use
Bnlang, we would like to hear from you. [info@bnlang.dev](mailto:info@bnlang.dev).

## Where to go next

- [Learn](/learn/): Learn to program with Bnlang, step by step.
- [Documentation](/docs/introduction/): The language, the library and the tools.
- [Use cases](use-cases.md): What you can build with Bnlang.
- [Download](/download/): Install bnl on your computer.
