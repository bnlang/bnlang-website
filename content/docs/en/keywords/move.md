# move

`move` (Bangla: `সরান`) takes ownership of a value.

## Form

```
move () => ...
function take(move self) { ... }
```

## Example

```
function main() {
    let name = string.from("Mina")
    let greet = move () => println("Hello, {name}")
    greet()
}
```

```
Hello, Mina
```

## Notes

- A `move` closure owns what it uses, so it can outlive the function that made it (for a thread, say).

## See also

- [`self`](self.md)
- [Memory](../guides/memory.md)
- [Keywords](../keywords.md)
