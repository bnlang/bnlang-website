# Threads

A thread runs at the same time as the rest of the program, on another core. `std.thread` starts them, `std.sync` shares data between them.

## Example

```
import std.sync { Receiver }
import std.thread

function main() {
    let inbox: Receiver[string] = Receiver.new()
    let first = inbox.sender()
    let second = first.share()

    let a = thread.spawn(move () => { first.send(string.from("hello from a")) })
    let b = thread.spawn(move () => { second.send(string.from("hello from b")) })
    a.join()
    b.join()

    var count = 0
    while count < 2 {
        if let message = inbox.receive() {
            count += 1
        }
    }
    println("{count} messages")

    let sum = thread.spawn(move () => {
        var total: i64 = 0
        for i in 1..=100 { total += i }
        return total
    })
    println(sum.join())
}
```

```
2 messages
5050
```

## Notes

- `thread.spawn` takes a `move` closure; `join()` waits and gives its result.
- A channel (`Receiver`, `Sender`) passes values between threads; `Mutex` and `Atomic` share one value.
- The compiler stops data that is not safe to share (`Send`) from going to another thread.

## See also

- [Async](async.md)
- [Closures](closures.md)
