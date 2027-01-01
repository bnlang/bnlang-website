# core.text

Text: searching, splitting, trimming and reading numbers.

## Example

```
import core.text

function main() {
    let line = "name = Mina"
    if let at = text.find(line, "=") {
        println(text.trim(&line[at + 1..line.len()]))
    }
    println(text.startsWith(line, "name"))
}
```

```
Mina
true
```

## Notes

- Positions are byte positions (UTF-8); results are views into the given text.
- Most of these are also methods of text: `line.trim()`, `line.split(",")`.

## See also

- [`&str`](../builtins/str.md)
- [All modules](../library.md)
