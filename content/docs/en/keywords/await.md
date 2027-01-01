# await

`await` (Bangla: `অপেক্ষা`) waits for the result of an async function.

## Form

```
let value = await name()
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

- It is written only inside an [`async`](async.md) function.
- While it waits, other tasks run.

## See also

- [`async`](async.md)
- [Keywords](../keywords.md)
