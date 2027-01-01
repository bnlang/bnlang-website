# println

`println` (Bangla: `লাইনলিখুন`) writes a value, then a line break.

## Form

```
println(value)
```

## Example

```
struct Point {
    x: int
    y: int
}

function main() {
    let name = "Mina"
    println("Hello, {name}!")
    println(3.5)
    println(Point { x: 1, y: 2 })
}
```

```
Hello, Mina!
3.5
Point { x: 1, y: 2 }
```

## Notes

- Any value can be written: text, numbers, structs, lists.
- `{...}` puts a value inside text.

## See also

- [`print`](print.md)
- [`eprintln`](eprintln.md)
- [All globals](../globals.md)
