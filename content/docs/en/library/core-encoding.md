# core.encoding

Bytes as text and back: hex and base64.

## Example

```
import core.encoding

function main(): ! {
    let hex = encoding.toHex("Hi".bytes())
    println(hex)
    println(encoding.fromHex(hex.text())?)
    println(encoding.toBase64("Hello".bytes()))
}
```

```
4869
[72, 105]
SGVsbG8=
```

## Notes

- The URL form of base64 uses `-` and `_` and no `=`.
- Decoding fails with `ErrorKind.InvalidData` on text that is not the encoding.

## See also

- [All modules](../library.md)
