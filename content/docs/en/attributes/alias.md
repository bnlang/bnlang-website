# @alias

`@alias` (Bangla: `@অপরনাম`) gives a second name to a function, struct, enum, variant, field, method or constant.

## Form

```
@alias("name")
```

## Example

```
@alias("twice")
function double(n: int): int {
    return n * 2
}

struct Point {
    @alias("left")
    x: int
    y: int
}

function main() {
    println(twice(21))
    let p = Point { left: 3, y: 4 }
    println(p.x)
}
```

```
42
3
```

## Notes

- Both names work everywhere, in this file and in files that import it.
- The library uses it for its Bangla names: `লিখুন` is `print`.
- `bnl translate` uses a Bangla second name: with `@alias("দ্বিগুণ")`, `double(21)` becomes `দ্বিগুণ(21)`.

## See also

- [`type`](../keywords/type.md)
- [All attributes](../attributes.md)
