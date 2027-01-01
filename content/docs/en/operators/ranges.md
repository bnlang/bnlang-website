# Ranges

A run of numbers, from one to another.

## The operators

| | |
|---|---|
| `a..b` | from `a` up to `b`, without `b` |
| `a..=b` | from `a` to `b`, with `b` |

## Example

```
function main() {
    for i in 0..3 {
        print("{i} ")
    }
    println("")
    for i in 1..=3 {
        print("{i} ")
    }
    println("")
    let items = [10, 20, 30, 40]
    println(&items[1..3])
}
```

```
0 1 2 
1 2 3 
[20, 30]
```

## Notes

- Ranges are used in [`for`](../keywords/for.md) loops, in `match` (`4..=9 => ...`), and for part of an array, list or text (`items[1..3]`).

## See also

- [`for`](../keywords/for.md)
- [`in`](../keywords/in.md)
- [All operators](../operators.md)
