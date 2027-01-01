# Error

The error of a `T!`: a message for people, and a kind for code.

## Methods

| | Bangla | |
|---|---|---|
| `err.message` | `বার্তা` | the message |
| `err.kind` |  | the kind: `NotFound`, `TimedOut` ... |
| `err.is(kind)` |  | whether it is of this kind |
| `Error.new(message)` | `নতুন` | an error with a message |
| `f().context(text)` |  | the same error, its message after `text: ` |

## Example

```
import std.fs

function main() {
    let text = fs.readFile("missing.txt") or err {
        println(err.message)
        println(err.is(ErrorKind.NotFound))
        return
    }
    println(text)
}
```

```
cannot open missing.txt: file not found
true
```

## Notes

- `"{err}"` and `println(err)` show the message.
- `return error("text")` makes an `Error` with that message.

## See also

- [`T!`](result.md)
- [`error`](../globals/error.md)
- [All builtins](../builtins.md)
