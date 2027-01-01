# Programs talking to each other

Ways for a Bnlang program to work with other programs on the same computer (processes,
pipes, local sockets, signals) and with its own threads. Across computers: `std.net` (TCP,
UDP) and `std.http`.

| You want | Use |
|---|---|
| run a program and get its output | `Command.output()` |
| talk to a running child through its stdin/stdout | `Command.spawn()` + pipes |
| a long-running service that other programs connect to | local sockets (`LocalListener`) |
| stop cleanly on Ctrl+C or a stop request | `std.signal` |
| share work between threads in one program | `std.thread`, `std.sync` |

## Running other programs (`std.process`)

```
import std.process { Command, Stdio }

let r = Command.new("git").args(&["log", "-1"]).dir("repo").timeout(Duration.seconds(5)).output()?
println("{r.code} {r.outText()}")

let s = process.shell("ls | wc -l")?           // sh -c, or cmd /c on Windows
```

- `Command`: `arg`, `args`, `dir`, `env`, `removeEnv`, `clearEnv`, `input` / `inputText`,
  `stdin` / `stdout` / `stderr(Stdio.Piped | Null | Inherit)`, `timeout`.
- `output()` captures everything; `status()` lets it use the console and gives the exit code.
- Arguments are passed as they are, never through a shell (no quoting problems); only
  `process.shell` uses one.

### Pipes: talking to a child while it runs

```
var child = Command.new("sort").stdin(Stdio.Piped).stdout(Stdio.Piped).spawn()?
var input = child.takeStdin() or { return error("no stdin") }
var output = child.takeStdout() or { return error("no stdout") }

io.writeText(&mut input, "pear\napple\n")?
input.close()                                  // the child sees the end of its input
println(io.readText(&mut output)?)             // apple, pear
let code = child.wait()?
```

The pipes are Readers and Writers ([foundation.md](foundation.md)), so line readers and
parsers work on them as on files. `waitFor(limit)`, `tryWait()` and `kill()` control the
child; `child.waitAsync()` and `Command.outputAsync()` for async functions.

## Local sockets (`std.net`)

A path instead of an address: for a service on the same computer (a database, a daemon, an
editor's language server). Faster than TCP on `127.0.0.1`, and only programs that may open
the path can connect. Linux, macOS and Windows 10 and later.

```
import std.net { LocalListener, LocalStream }

// the service
var server = LocalListener.bind("/tmp/app.sock")?     // a stale file is replaced
for {
    var client = server.accept()?
    thread.spawn(move () => serve(&mut client))
}

// a program using it
var conn = LocalStream.connect("/tmp/app.sock")?
io.writeText(&mut conn, "status\n")?
```

- A `LocalStream` is a Reader and Writer, with timeouts and `shutdownWrite`, like a
  `TcpStream`: a protocol written for one works on the other.
- Closing the listener removes the file.
- `AsyncLocalListener` / `AsyncLocalStream` for async functions.
- On Windows, use a path in a folder of the user's (`process.temporaryFile("app")`).

## Stopping cleanly (`std.signal`)

```
import std.signal

while !signal.stopRequested() { work() }   // Ctrl+C or a stop request: the loop ends
signal.waitForStop()                       // a program that only serves
await signal.stopped()                     // the same, in an async function
```

Catches Ctrl+C, SIGTERM (Linux, macOS) and, on Windows, closing the console window or
shutting down. Catching starts with the first call. A second Ctrl+C ends the program at once
(exit code 130).

## Threads in one program (`std.thread`, `std.sync`)

```
import std.thread
import std.sync { Mutex, Receiver }

let total = Mutex.new(0)
let mine = total.share()                      // another handle to the same value
let t = thread.spawn(move () => {
    var n = mine.lock()
    *n.getMut() += 1
})
t.join()

let inbox: Receiver[string] = Receiver.new()  // a channel
let outbox = inbox.sender()
thread.spawn(move () => { outbox.send(string.from("hello")) })
while let message = inbox.receive() { println(message.text()) }
```

- `Mutex[T]`: one thread at a time; `Atomic`: a counter without a lock; `Receiver` /
  `Sender`: a channel.
- Only values that are safe to send (`Send`) go to another thread: the compiler checks it.
- A `Thread` that goes away without `join()` is waited for.
