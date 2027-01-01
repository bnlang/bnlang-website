# std.zip

Zip archives: reading and writing them.

## Example

```
import std.zip { ZipReader, ZipWriter }

function main(): ! {
    var w = ZipWriter.new()
    w.add("hello.txt", "Hello!".bytes())?
    w.save("bundle.zip")?

    let zip = ZipReader.open("bundle.zip")?
    for e in zip.entries().iter() {
        println("{e.name}: {e.size} bytes")
    }
}
```

```
hello.txt: 6 bytes
```

## Notes

- `extractAll` refuses names with `..` or a leading `/`, which would write outside the folder.
- Encrypted entries are refused.

## See also

- [`core.compress`](core-compress.md)
- [All modules](../library.md)
