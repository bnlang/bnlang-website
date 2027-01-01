# T?

A `T`, or `null`: for a value that may not be there.

## Methods

| | |
|---|---|
| `return null` | no value |
| `if let x = value { ... }` | only when there is a value |
| `value or { other }` | the value, or `other` |
| `value?` | in a function giving `T?`: `null` goes up |
| `value == null` | whether there is none |

## Example

```
function firstEven(items: &[]int): int? {
    for n in items {
        if n % 2 == 0 { return n }
    }
    return null
}

function main() {
    if let n = firstEven(&[3, 7, 8, 5]) {
        println("found {n}")
    }
    let none = firstEven(&[1, 3])
    println(none)
    println(none or { -1 })
}
```

```
found 8
null
-1
```

## Notes

- A plain `T` is never `null`, so a missing value cannot be forgotten.

## See also

- [`T!`](result.md)
- [`null`](../keywords/null.md)
- [All builtins](../builtins.md)
