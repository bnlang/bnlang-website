# &str

Text the program reads: a literal such as `"Dhaka"`, or part of other text.

## Methods

| | |
|---|---|
| `s.trim()` | without spaces at the ends |
| `s.split(",")`, `s.lines()`, `s.words()` | the parts |
| `s.contains(part)` | whether the text has it |
| `s.find(part)` | its byte position, or `null` |
| `s.replace(from, to)` | a new `string` |
| `s.toUpper()`, `s.toLower()` | in capitals, in small letters |
| `s.parseInt()`, `s.parseFloat()` | the number, or `null` |
| `s.charCount()` | how many characters |

## Example

```
function main() {
    let line = " rice, lentils , fish "
    for item in line.split(",") {
        println("[{item.trim()}]")
    }
    println(line.contains("fish"))
    println("42".parseInt().or(0) + 1)
    println("বাংলা".charCount())
}
```

```
[rice]
[lentils]
[fish]
true
43
5
```

## Notes

- `len()` counts bytes; `charCount()` counts characters: `"বাংলা"` has 5 characters.
- A `&string` is taken where a `&str` is wanted.

## See also

- [`string`](string.md)
- [All builtins](../builtins.md)
