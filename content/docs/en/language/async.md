# Async

An `async function` can wait without blocking the thread, so many tasks share one thread.

## Example

```
import std.task
import std.time { Duration }

async function slowDouble(n: int): int {
    await task.sleep(Duration.millis(100))
    return n * 2
}

async function both(): int {
    let a = await slowDouble(10)
    let b = await slowDouble(11)
    return a + b
}

function main() {
    println(task.block(both()))
}
```

```
42
```

## Notes

- Calling an async function runs nothing yet: it gives a `Future[T]`.
- `await` runs it inside another async function; `task.block` runs it from ordinary code.
- `task.spawn` runs a task alongside, `task.all` waits for several, `task.timeout` gives up after a time.
- Tasks take turns on one thread; for work on several cores, use threads.

## See also

- [`async`](../keywords/async.md)
- [`await`](../keywords/await.md)
- [Threads](threads.md)
