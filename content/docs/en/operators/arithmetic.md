# Arithmetic

Adding, subtracting, multiplying and dividing numbers.

## The operators

| | |
|---|---|
| `+` | add |
| `-` | subtract |
| `*` | multiply |
| `/` | divide |
| `%` | remainder |
| `-x` | negative |

## Example

```
function main() {
    println(7 + 2)
    println(7 - 2)
    println(7 * 2)
    println(7 / 2)
    println(7 % 2)
    println(7.0 / 2.0)
}
```

```
9
5
14
3
1
3.5
```

## Notes

- Both sides have the same type: `2 + 1.5` is an error; write `2.0 + 1.5`, or convert with `as`.
- `/` of whole numbers drops the fraction: `7 / 2` is `3`.
- Going past a type's range, or dividing a whole number by zero, stops the program.

## See also

- [Assignment](assignment.md)
- [`as`](../keywords/as.md)
- [All operators](../operators.md)
