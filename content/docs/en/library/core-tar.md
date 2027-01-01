# core.tar

Tar archives: writing and reading them in memory.

## Example

```
import core.tar
import core.tar { TarWriter }

function main(): ! {
    var t = TarWriter.new()
    t.addFile("hello.txt", "Hello".bytes(), 0o644)?
    let archive = t.finish()
    for e in tar.read(archive.items())? {
        println("{e.name}: {e.data.len()} bytes")
    }
}
```

```
hello.txt: 5 bytes
```

## Notes

- With `core.compress` it becomes a `.tar.gz`.
- Reading also takes the long names of pax and GNU headers.

## See also

- [`core.compress`](core-compress.md)
- [All modules](../library.md)
