# Assignment

Giving a variable a new value.

## The operators

| | |
|---|---|
| `=` | a new value |
| `+=` `-=` `*=` `/=` `%=` | `x += 1` is `x = x + 1` |
| `&=` `\|=` `^=` `<<=` `>>=` | the same for bits |

## Example

```
function main() {
    var x = 10
    x += 5
    x *= 2
    x -= 4
    println(x)
    x = 0
    println(x)
}
```

```
26
0
```

## Notes

- Only a [`var`](../keywords/var.md) can be given a new value.
- There is no `++` or `--`: write `i += 1`.

## See also

- [`var`](../keywords/var.md)
- [Arithmetic](arithmetic.md)
- [All operators](../operators.md)
