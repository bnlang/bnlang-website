# var

`var` (Bangla: `চলক`) makes a variable that can change.

## Form

```
var name = value
var name: Type = value
```

## Examples

```
function main() {
    var count = 0
    count = count + 1
    count += 1
    println(count)
}
```

```
2
```

A list that grows is a `var` too, because adding to it changes it:

```
function main() {
    var names: List[&str] = []
    names.push("Mina")
    names.push("Rafi")
    println(names.len())
}
```

## The type stays

A variable keeps the type it was made with:

```
var count = 0
count = "ten"    // error: `count` is an `int`
```

## Notes

- Prefer [`let`](let.md); use `var` only when the value really changes.
- A changing value passed to a function is passed as `&mut name`, so the change is plain to
  see.

## See also

- [`let`](let.md)
- [`for`](for.md): a loop's own variable
- [Keywords](../keywords.md)
