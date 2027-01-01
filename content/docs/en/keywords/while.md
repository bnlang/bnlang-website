# while

`while` (Bangla: `যতক্ষণ`) repeats code while a condition is true.

## Form

```
while condition {
    ...
}
```

## Example

```
function main() {
    var n = 1
    while n < 100 {
        n *= 3
    }
    println(n)
}
```

```
243
```

## Notes

- `for { ... }` with no condition loops until a [`break`](break.md).

## See also

- [`for`](for.md)
- [`break`](break.md)
- [Keywords](../keywords.md)
