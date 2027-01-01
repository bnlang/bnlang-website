# type

`type` (Bangla: `প্রকার`) gives a type another name.

## Form

```
type Name = Type
```

## Example

```
type Score = u32

function best(a: Score, b: Score): Score {
    if a > b { return a }
    return b
}

function main() {
    println(best(72, 85))
}
```

```
85
```

## Notes

- The new name is the same type, not a new one: a `Score` is a `u32`.

## See also

- [`struct`](struct.md)
- [Keywords](../keywords.md)
