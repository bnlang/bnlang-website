# Logic

Joining `bool` values: and, or, not.

## The operators

| | |
|---|---|
| `&&` | and: true when both are |
| `\|\|` | or: true when either is |
| `!` | not: `!true` is `false` |

## Example

```
function main() {
    let hasTicket = true
    let age = 15
    println(hasTicket && age >= 18)
    println(hasTicket || age >= 18)
    println(!hasTicket)
}
```

```
false
true
false
```

## Notes

- `&&` and `||` stop as soon as the answer is known: in `a && b`, `b` is not computed when `a` is false.

## See also

- [Comparison](comparison.md)
- [`true`](../keywords/true.md)
- [All operators](../operators.md)
