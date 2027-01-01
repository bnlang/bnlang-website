# The bnl command

`bnl` is the compiler and every tool around it, in one program.

| | |
|---|---|
| [`bnl new`](tools/new.md) | makes a new program: a folder with `bnl.toml` and a `main.bnl` to start from |
| [`bnl run`](tools/run.md) | builds a program and runs it |
| [`bnl build`](tools/build.md) | compiles a program to an executable file |
| [`bnl test`](tools/test.md) | runs the program's `@test` functions, each in its own process |
| [`bnl check`](tools/check.md) | looks for errors without making a program: faster than a build |
| [`bnl fmt`](tools/fmt.md) | lays code out the standard way: indentation, spaces and blank lines |
| [`bnl translate`](tools/translate.md) | turns the keywords and library names of code into Bangla or English |
| [`bnl bind`](tools/bind.md) | writes Bnlang declarations for a C header |
| [`bnl add`](tools/add.md) | adds a package to the program's `bnl.toml` |
| [`bnl update`](tools/update.md) | moves the packages to the newest versions `bnl.toml` allows |
| [`bnl fetch`](tools/fetch.md) | downloads the program's packages, so it can be built without a network later |

`bnl --help` lists every command and option; `bnl --version` prints the version.
