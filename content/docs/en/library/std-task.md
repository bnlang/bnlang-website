# std.task

Running async functions: tasks and timers on one thread.

## Example

```
import std.task
import std.time { Duration }

async function after(ms: i64, n: int): int {
    await task.sleep(Duration.millis(ms))
    return n
}

async function run(): int {
    let slow = await task.timeout(Duration.millis(50), after(500, 1))
    println(slow == null)
    return await after(10, 42)
}

function main() {
    println(task.block(run()))
}
```

```
true
42
```

## Notes

- `task.block` runs a future to its end; `spawn`, `all` and `timeout` combine them.
- Tasks take turns; nothing runs in parallel, so they need no locks.

## See also

- [Async](../language/async.md)
- [`std.thread`](std-thread.md)
- [All modules](../library.md)
