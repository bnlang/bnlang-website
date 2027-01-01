# The library

Import what you need: `import std.fs`, `import core.json`. `core` works everywhere, microcontrollers too; `std` needs an operating system.

## core: works everywhere

| | |
|---|---|
| [`core.text`](library/core-text.md) | Text: searching, splitting, trimming and reading numbers |
| [`core.math`](library/core-math.md) | Numbers: smaller and larger, absolute values, and functions of `f64` such as `sqrt`, `pow`, `sin` and `log` |
| [`core.json`](library/core-json.md) | JSON: reading text into a `Value`, building values, and writing them back |
| [`core.regex`](library/core-regex.md) | Regular expressions, in time linear in the text |
| [`core.io`](library/core-io.md) | Streams of bytes: a `Reader` gives bytes, a `Writer` takes them, and buffered versions of both |
| [`core.bytes`](library/core-bytes.md) | Bytes: numbers in big- and little-endian order, comparing, and `Buffer` |
| [`core.encoding`](library/core-encoding.md) | Bytes as text and back: hex and base64 |
| [`core.hash`](library/core-hash.md) | Hash values: a number computed from a value, the same for equal values. `Map` uses them |
| [`core.compress`](library/core-compress.md) | Compression: DEFLATE, gzip and zlib, with their checksums |
| [`core.tar`](library/core-tar.md) | Tar archives: writing and reading them in memory |
| [`core.atomic`](library/core-atomic.md) | Atomic operations on integers in memory, for code that shares memory between threads |
| [`core.tls`](library/core-tls.md) | TLS 1.3, client and server, without input or output of its own: it takes the bytes that came and gives the bytes to send |
| [`core.x509`](library/core-x509.md) | X.509 certificates: reading them and checking them against trusted roots |

## std: needs an operating system

| | |
|---|---|
| [`std.fs`](library/std-fs.md) | Files and folders: reading and writing whole files, making and deleting folders |
| [`std.path`](library/std-path.md) | File paths as text: joining them and taking them apart |
| [`std.io`](library/std-io.md) | Reading what the user types (standard input), and the console as streams |
| [`std.env`](library/std-env.md) | Environment variables and the current folder |
| [`std.process`](library/std-process.md) | The running program: its arguments, and ending it with an exit code |
| [`std.command`](library/std-command.md) | Starting other programs: arguments, folder, environment, input and output, time limits |
| [`std.args`](library/std-args.md) | Reading the command line: options such as `--verbose`, `-v` and `--out file`, and the other arguments |
| [`std.time`](library/std-time.md) | Time: measuring how long something takes, waiting, dates and time zones |
| [`std.random`](library/std-random.md) | Random numbers from the operating system: good for keys and tokens as well as games |
| [`std.thread`](library/std-thread.md) | Threads: work that runs at the same time as the rest of the program |
| [`std.task`](library/std-task.md) | Running async functions: tasks and timers on one thread |
| [`std.net`](library/std-net.md) | Networking: TCP, UDP, local sockets and name lookups |
| [`std.signal`](library/std-signal.md) | Stopping cleanly on Ctrl+C or a stop request from the system |
| [`std.http`](library/std-http.md) | HTTP/1.1: a client (`http://` and `https://`) and a server |
| [`std.tls`](library/std-tls.md) | TLS over TCP: an encrypted, checked connection, as `https://` uses |
| [`std.zip`](library/std-zip.md) | Zip archives: reading and writing them |
| [`std.term`](library/std-term.md) | The terminal: whether output goes to one, its size, colors, and reading a password |
| [`std.test`](library/std-test.md) | Part of what `bnl test` builds: it tells the program which `@test` function to run |

`string`, `List` and `Map` need no `import`: see [Builtins](builtins.md).
