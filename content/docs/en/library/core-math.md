# core.math

Numbers: smaller and larger, absolute values, and functions of `f64` such as `sqrt`, `pow`, `sin` and `log`.

## Example

```
import core.math

function main() {
    println(math.sqrt(3.0 * 3.0 + 4.0 * 4.0))
    println(math.max(7, 12))
    println(math.abs(-5))
    println(math.pow(2.0, 10.0))
}
```

```
5.0
12
5
1024.0
```

## Notes

- Written in Bnlang, so they work everywhere, a microcontroller too.
- `sqrt`, `floor`, `ceil`, `round` and `trunc` are exact.

## See also

- [Numbers](../builtins/numbers.md)
- [All modules](../library.md)
