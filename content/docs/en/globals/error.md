# error

`error` (Bangla: `ব্যর্থ`) ends a function with an error.

## Form

```
return error(value)
```

## Example

```
function parseAge(text: &str): i64! {
    let n = text.parseInt() or { return error("not a number: {text}") }
    if n < 0 { return error("an age cannot be negative") }
    return n
}

function main() {
    println(parseAge("21") or { 0 })
    let age = parseAge("-3") or err {
        println("bad age: {err}")
        return
    }
    println(age)
}
```

```
21
bad age: an age cannot be negative
```

## Notes

- Text makes an `Error` with that message.
- It is written in a function that can fail: `T!`.

## See also

- [`panic`](panic.md)
- [All globals](../globals.md)
