# Bits

Working with the bits of whole numbers.

## The operators

| | |
|---|---|
| `&` | and |
| `\|` | or |
| `^` | exclusive or |
| `<<`, `>>` | shift left, right |
| `!` | flip every bit (`!0` is all ones) |

## Example

```
function main() {
    let a: u8 = 0b1100
    let b: u8 = 0b1010
    println(a & b)
    println(a | b)
    println(a ^ b)
    println(1 << 4)
    println(a >> 2)
}
```

```
8
14
6
16
3
```

## Notes

- `0b1100` writes a number in binary, which makes bit work easier to read.

## See also

- [Arithmetic](arithmetic.md)
- [Literals](../basics/literals.md)
- [All operators](../operators.md)
