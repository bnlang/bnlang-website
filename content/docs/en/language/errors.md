# Errors and null

Errors and missing values are ordinary results: `T!` is a value or an error, `T?` a value or `null`.

## Example

```
function findAge(name: &str): int? {
    if name == "Mina" { return 12 }
    return null
}

function parseDigit(c: char): int! {
    if c < '0' || c > '9' { return error("not a digit: {c}") }
    return (c as u8 - '0' as u8) as int
}

function total(): int! {
    let a = parseDigit('7')?
    let b = parseDigit('x').or(0)
    return a + b
}

function main() {
    if let age = findAge("Mina") {
        println("Mina is {age}")
    }
    println(findAge("Raju") or { -1 })
    println(total() or { 0 })
    let d = parseDigit('?') or err {
        println("skipped: {err.message}")
        0
    }
    println(d)
}
```

```
Mina is 12
-1
7
skipped: not a digit: ?
0
```

## Notes

- `?` passes an error (or `null`) up to the caller.
- `or { }` and `or err { }` handle it where it happens; `.or(value)` gives a value in its place.
- Errors are not exceptions: nothing is slower when there is no error.
- `T?!` may fail and may also find nothing.

## See also

- [`T!`](../builtins/result.md)
- [`T?`](../builtins/optional.md)
- [Errors: ? and or](../operators/errors.md)
