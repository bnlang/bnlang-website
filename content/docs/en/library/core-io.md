# core.io

Streams of bytes: a `Reader` gives bytes, a `Writer` takes them, and buffered versions of both.

## Example

```
import core.bytes { Buffer }
import core.io { BufferedReader }

function main(): ! {
    let input = Buffer.from("one\ntwo\nthree\n".bytes())
    var lines = BufferedReader.new(input)
    var line = string.new()
    var n = 0
    while lines.readLine(&mut line)? { n += 1 }
    println("{n} lines")
}
```

```
3 lines
```

## Notes

- Files, the console, network connections and `Buffer` are all Readers and Writers.
- `BufferedWriter` collects small writes; call `flush()` at the end.

## See also

- [`core.bytes`](core-bytes.md)
- [`std.fs`](std-fs.md)
- [All modules](../library.md)
