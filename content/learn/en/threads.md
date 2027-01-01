# Threads

A thread runs at the same time as the rest of the program, on another core. The compiler checks that threads share data safely.

## Starting a thread

`thread.spawn` runs a `move` closure; `join()` waits for it and gives its result.

```
import std.thread

function main() {
    let worker = thread.spawn(move () => {
        var sum: i64 = 0
        for i in 1..=1000000 { sum += i }
        return sum
    })
    println("working...")
    println(worker.join())
}
```

```
working...
500000500000
```

## Sharing a value

A `Mutex` lets one thread at a time change a value. `share()` gives each thread its own handle to it.

```
import std.sync { Mutex }
import std.thread

function main() {
    let count = Mutex.new(0)
    let a = count.share()
    let b = count.share()
    let first = thread.spawn(move () => {
        for _ in 0..1000 {
            var n = a.lock()
            *n.getMut() += 1
        }
    })
    let second = thread.spawn(move () => {
        for _ in 0..1000 {
            var n = b.lock()
            *n.getMut() += 1
        }
    })
    first.join()
    second.join()
    println(*count.lock().get())
}
```

```
2000
```

## Exercises

1. Add the numbers 1 to 2,000,000 in two threads, each doing half.
2. Remove the `Mutex` and change the shared value directly: read what the compiler says.

Next: a web server.
