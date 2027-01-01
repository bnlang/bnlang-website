# Comparison

Comparing two values: the result is a `bool`.

## The operators

| | |
|---|---|
| `==` | equal |
| `!=` | not equal |
| `<`, `<=` | less, less or equal |
| `>`, `>=` | greater, greater or equal |

## Example

```
function main() {
    let age = 20
    println(age >= 18)
    println(age == 21)
    println("apple" < "banana")
    println('ক' != 'খ')
}
```

```
true
false
true
true
```

## Notes

- Numbers, characters, `bool`s and text compare with `==`; numbers, characters and text with `<` and the rest.
- Comparisons cannot be chained: write `a < b && b < c`.

## See also

- [Logic](logic.md)
- [`if`](../keywords/if.md)
- [All operators](../operators.md)
