# string

Text that the program owns and can grow.

## Methods

| | Bangla | |
|---|---|---|
| `string.from(text)` | `থেকে` | a string with this text |
| `string.new()` | `নতুন` | an empty string |
| `s.push(text)` | `যোগ` | adds text at the end |
| `s.pushChar(c)` |  | adds a character |
| `s.text()` | `লেখা` | its text, as `&str` |
| `s.len()` | `দৈর্ঘ্য` | its length in bytes |
| `s.isEmpty()` | `খালি` | whether it is empty |
| `s.copy()` | `অনুলিপি` | a second string with the same text |

## Example

```
function main() {
    var s = string.from("Hello")
    s.push(", Dhaka")
    s.pushChar('!')
    println(s)
    println("{s.len()} bytes, empty: {s.isEmpty()}")
    let shout = s.toUpper()
    println(shout)
}
```

```
Hello, Dhaka!
13 bytes, empty: false
HELLO, DHAKA!
```

## Notes

- Every method of [`&str`](str.md) works on a `string` too.

## See also

- [`&str`](str.md)
- [All builtins](../builtins.md)
