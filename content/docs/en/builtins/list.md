# List

Values of one type, in order; it grows as items are added.

## Methods

| | Bangla | |
|---|---|---|
| `list.push(x)` | `যোগ` | adds at the end |
| `list[i]` |  | the item at i (from 0) |
| `list.pop()` | `শেষগ্রহণ` | takes the last one off, or `null` |
| `list.remove(i)` | `মুছুন` | takes the item at i out |
| `list.len()` | `দৈর্ঘ্য` | how many items |
| `list.sort()` | `সাজান` | in order, smallest first |
| `list.contains(&x)` | `আছে` | whether an item is equal to x |
| `list.first()`, `list.last()` |  | the first, the last, or `null` |

## Example

```
function main() {
    var marks: List[int] = [72, 85, 64]
    marks.push(90)
    marks.sort()
    println(marks)
    println("first {marks[0]}, last {marks.last() or { 0 }}")
    println(marks.contains(&85))
    let removed = marks.remove(0)
    println("removed {removed}: {marks}")
}
```

```
[64, 72, 85, 90]
first 64, last 90
true
removed 64: [72, 85, 90]
```

## Notes

- `[1, 2, 3]` makes a list where the type says `List`; `[]` an empty one.

## See also

- [`Map`](map.md)
- [Arrays and slices](arrays.md)
- [All builtins](../builtins.md)
