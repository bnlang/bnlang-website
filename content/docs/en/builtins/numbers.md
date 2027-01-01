# Numbers

Whole numbers and numbers with a fraction, of several sizes.

## Methods

| | |
|---|---|
| `i8` ... `i128` | whole numbers with a sign |
| `u8` ... `u128` | whole numbers from 0 |
| `int`, `uint` | `isize`, `usize`: the size of an address |
| `f32`, `f64` (`float`) | numbers with a fraction |
| `x as T` | another number type |
| `x.wrappingAdd(y)` | adds, wrapping around instead of stopping |

## Example

```
function main() {
    let a: u8 = 250
    let b: i64 = -9_000_000_000
    let c: f32 = 1.5
    println("{a} {b} {c}")
    println(a as int + 10)
    println(7 / 2)
    println(7.0 / 2.0)
    println(a.wrappingAdd(10))
}
```

```
250 -9000000000 1.5
260
3
3.5
4
```

## Notes

- A whole number that goes past its type's range stops the program; `wrappingAdd` wraps around instead.
- `core.math` has `min`, `max`, `abs`, `sqrt`, `pow` and more.

## See also

- [Types](../basics/types.md)
- [Arithmetic](../operators/arithmetic.md)
- [All builtins](../builtins.md)
