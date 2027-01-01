# core.bytes

Bytes: numbers in big- and little-endian order, comparing, and `Buffer`.

## Example

```
import core.bytes

function main() {
    var header: List[u8] = []
    bytes.pushU16Be(&mut header, 443)
    println(header)
    println(bytes.u16Be(header.items(), 0))
}
```

```
[1, 187]
443
```

## Notes

- `Be` (biggest byte first) is the order of network protocols; `Le` that of most file formats.
- `Buffer` is bytes in memory that is a Reader and a Writer.

## See also

- [`core.io`](core-io.md)
- [All modules](../library.md)
