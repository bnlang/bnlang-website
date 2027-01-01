# as

`as` (Bangla: `যেমন`) converts a number to another type, or gives an import another name.

## Form

```
value as Type
import module as name
```

## Example

```
import core.text as t

function main() {
    let n = 7
    let half = n as f64 / 2.0
    println(half)
    println('A' as u32)
    println(t.words("a b").len())
}
```

```
3.5
65
2
```

## Notes

- `'A' as u32` gives the character's number.
- A whole number too big for the new type stops the program.

## See also

- [`import`](import.md)
- [Types](../basics/types.md)
- [Keywords](../keywords.md)
