# mut

`mut` (Bangla: `পরিবর্তনশীল`) says a reference or a method may change the value.

## Form

```
&mut value
function change(mut self) { ... }
```

## Example

```
function addOne(list: &mut List[int]) {
    list.push(1)
}

function main() {
    var items: List[int] = [5]
    addOne(&mut items)
    println(items)
}
```

```
[5, 1]
```

## Notes

- `&value` lends it to read, `&mut value` to change. The value itself is made with [`var`](var.md).

## See also

- [`var`](var.md)
- [`self`](self.md)
- [Memory](../guides/memory.md)
- [Keywords](../keywords.md)
