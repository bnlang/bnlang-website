# std.thread

Threads: work that runs at the same time as the rest of the program.

## Example

```
import std.thread

function main() {
    let worker = thread.spawn(move () => {
        var sum: i64 = 0
        for i in 1..=1000 { sum += i }
        return sum
    })
    println(worker.join())
}
```

```
500500
```

## Notes

- The closure must own what it uses (`move`), and all of it must be `Send`.
- `std.sync` has `Mutex`, `Atomic` and channels for sharing.

## See also

- [Threads](../language/threads.md)
- [`std.task`](std-task.md)
- [All modules](../library.md)
