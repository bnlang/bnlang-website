# match

`match` (Bangla: `মিল`) chooses code by the shape of a value.

## Form

```
match value {
    pattern => result
    _ => other
}
```

## Example

```
function name(n: int): &str {
    return match n {
        0 => "zero"
        1 | 2 | 3 => "small"
        x if x < 0 => "negative"
        _ => "large"
    }
}

function main() {
    println(name(2))
    println(name(-5))
    println(name(40))
}
```

```
small
negative
large
```

## Notes

- Every possible value must be covered; `_` covers the rest.
- `|` joins patterns; `if` after a pattern adds a condition.
- `match` gives a value.

## See also

- [`enum`](enum.md)
- [`if`](if.md)
- [Keywords](../keywords.md)
