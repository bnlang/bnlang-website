# or

`or` (Bangla: `অথবা`) handles an error or a `null` right where it happens.

## Form

```
let value = f() or err {
    ...
}
let value = f() or { ... }
```

## Example

```
import std.fs

function main() {
    let n = "42".parseInt() or { return }   // a `T?`: `or { ... }`
    let m = "x".parseInt().or(0)            // a value in its place
    println(n + m)
    let data = fs.readFile("missing.txt") or err {   // a `T!`: the error is `err`
        println("cannot read: {err}")
        return
    }
    println(data.len())
}
```

```
42
cannot read: cannot open missing.txt: file not found
```

## Notes

- The block gives a value in place of the result, or leaves (`return`, `break`).
- `f().or(value)` is a shorter form: that value if it failed.
- `f()?` instead passes the error to the caller.

## See also

- [`null`](null.md)
- [Errors and null](../guides/syntax.md#errors-and-null)
- [Keywords](../keywords.md)
