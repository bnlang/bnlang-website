# Errors: ? and or

Handling a call that may fail (`T!`) or give `null` (`T?`).

## The operators

| | |
|---|---|
| `f()?` | the value; if it failed, return the error from this function |
| `f() or { value }` | the value; if it failed or is `null`, this value instead |
| `f() or err { ... }` | the same, with the error named `err` |
| `f().or(value)` | a short form: the value, or `value` |

## Example

```
import std.fs

function firstLine(path: &str): string! {
    let data = fs.readFile(path)?
    return string.from(data.text().lines().first() or { "" })
}

function main() {
    let line = firstLine("missing.txt") or err {
        println("failed: {err}")
        return
    }
    println(line)
}
```

```
failed: cannot open missing.txt: file not found
```

## Notes

- `?` is written only in a function that can fail (or give `null`) itself.
- `or` ends an expression: `(f() or { 0 }) + 1` needs the parentheses.

## See also

- [`or`](../keywords/or.md)
- [`null`](../keywords/null.md)
- [Errors and null](../guides/syntax.md#errors-and-null)
- [All operators](../operators.md)
