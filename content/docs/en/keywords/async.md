# async

`async` (Bangla: `অসমলয়`) makes a function that can wait without blocking the thread.

## Form

```
async function name(): Type { ... }
```

## Example

```
import std.task
import std.time { Duration }

async function slowDouble(x: int): int {
    await task.sleep(Duration.millis(10))
    return x * 2
}

function main() {
    let n = task.block(slowDouble(21))
    println(n)
}
```

```
42
```

## Notes

- Calling it gives a `Future`; [`await`](await.md) waits for its result.
- `task.block` (std.task) runs one from a function that is not async, such as `main`.

## See also

- [`await`](await.md)
- [Keywords](../keywords.md)
