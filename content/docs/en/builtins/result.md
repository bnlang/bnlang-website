# T!

A `T`, or an [`Error`](error.md): the result of work that can fail.

## Methods

| | |
|---|---|
| `return error("text")` | fail |
| `f()?` | the value, or return the error |
| `f() or err { ... }` | handle the error here |
| `f().or(value)` | the value, or `value` |
| `match f() { .Ok(v) => ..., .Error(e) => ... }` | each case its own arm |

## Example

```
function half(n: int): int! {
    if n % 2 != 0 { return error("{n} is odd") }
    return n / 2
}

function quarter(n: int): int! {
    return half(half(n)?)
}

function main() {
    println(quarter(20) or { 0 })
    match quarter(6) {
        .Ok(v) => println("ok {v}")
        .Error(e) => println("failed: {e}")
    }
}
```

```
5
failed: 3 is odd
```

## Notes

- `!` alone is nothing, or an error: `function save(): !`.
- `T!E` fails with an error type of your own.

## See also

- [`Error`](error.md)
- [Errors: ? and or](../operators/errors.md)
- [All builtins](../builtins.md)
