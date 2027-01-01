# std.path

File paths as text: joining them and taking them apart.

## Example

```
import std.path

function main() {
    let p = path.join("docs", "notes.txt")
    println(p)
    println(path.fileName(&p))
    println(path.extension(&p))
    println(path.parent(&p))
}
```

```
docs/notes.txt
notes.txt
txt
docs
```

## Notes

- Nothing here touches the disk.
- Both `/` and `\` separate folders; `join` adds `/`.

## See also

- [`std.fs`](std-fs.md)
- [All modules](../library.md)
