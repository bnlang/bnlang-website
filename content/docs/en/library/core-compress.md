# core.compress

Compression: DEFLATE, gzip and zlib, with their checksums.

## Example

```
import core.compress

function main(): ! {
    let data = "hello hello hello hello hello".bytes()
    let packed = compress.gzip(data, 9)
    let back = compress.gunzip(packed.items())?
    println("{data.len()} -> {packed.len()} -> {back.len()} bytes")
}
```

```
29 -> 28 -> 29 bytes
```

## Notes

- Levels go from 0 (store) to 9 (smallest).
- The `...Limit` versions stop past a size, against "zip bombs"; the others allow 1 GiB.

## See also

- [`core.tar`](core-tar.md)
- [`std.zip`](std-zip.md)
- [All modules](../library.md)
