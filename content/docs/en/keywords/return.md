# return

`return` (Bangla: `ফেরত`) ends a function, and gives its result.

## Form

```
return value
return
```

## Example

```
function square(x: int): int {
    return x * x
}

function main() {
    println(square(7))
}
```

```
49
```

## Notes

- A function without a result type ends at its last line, or at a `return` alone.
- `return error(...)` fails ([`or`](or.md)).

## See also

- [`function`](function.md)
- [Keywords](../keywords.md)
