# null

`null` (Bangla: `নাল`) means no value, for a type that allows it: `T?`.

## Form

```
function find(): Type? { return null }
```

## Example

```
function find(names: &[]&str, wanted: &str): usize? {
    for i in 0..names.len() {
        if names[i] == wanted { return i }
    }
    return null
}

function main() {
    let names = ["Mina", "Raju"]
    if let i = find(&names, "Raju") { println("found at {i}") }
    if find(&names, "Rina") == null { println("no Rina") }
}
```

```
found at 1
no Rina
```

## Notes

- `if let x = value { ... }` runs only when there is a value.
- A plain `T` is never `null`.

## See also

- [`or`](or.md)
- [Errors and null](../guides/syntax.md#errors-and-null)
- [Keywords](../keywords.md)
