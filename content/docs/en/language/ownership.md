# Ownership and borrowing

Each value has one owner and is freed when the owner goes away. `&` borrows it to read, `&mut` to change.

## Example

```
function length(text: &string): usize {
    return text.len()
}

function addWorld(text: &mut string) {
    text.push(", world")
}

function main() {
    var s = string.from("hello")
    println(length(&s))
    addWorld(&mut s)
    println(s)

    let t = s
    let u = t.copy()
    println("{t} / {u}")
}
```

```
5
hello, world
hello, world / hello, world
```

## Notes

- `let t = s` moves `s`: `s` cannot be used after it. `.copy()` makes a second value.
- Numbers, `bool`, `char` and references are copied, not moved.
- While a value is borrowed with `&mut`, nothing else may use it.
- All of this is checked while compiling; there is no garbage collector.

## See also

- [References: & and *](../operators/references.md)
- [`move`](../keywords/move.md)
- [Memory](../guides/memory.md)
