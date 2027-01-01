# Arrays and slices

An array has a fixed number of values; a slice is part of an array or list.

## Methods

| | |
|---|---|
| `[1, 2, 3]` | an array of three (`[3]int`) |
| `[0; 8]` | eight zeros |
| `a[i]` | the item at i |
| `&a[1..3]` | a slice: items 1 and 2 (`&[]int`) |
| `a.len()` | how many items |

## Example

```
function total(items: &[]int): int {
    var sum = 0
    for n in items { sum += n }
    return sum
}

function main() {
    var days = [3, 5, 2, 8, 6]
    days[0] = 4
    println(days)
    println(days.len())
    let middle = &days[1..4]
    println(middle)
    println(total(middle))
    let zeros = [0; 3]
    println(zeros)
}
```

```
[4, 5, 2, 8, 6]
5
[5, 2, 8]
15
[0, 0, 0]
```

## Notes

- A function that takes `&[]int` works with arrays, lists (`list.items()`) and slices.
- An index past the end stops the program.

## See also

- [`List`](list.md)
- [Ranges](../operators/ranges.md)
- [All builtins](../builtins.md)
