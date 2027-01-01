# Self

`Self` (Bangla: `নিজধরন`) is the type a method belongs to.

## Form

```
function new(): Self { return Self { ... } }
```

## Example

```
struct Counter {
    count: int

    function new(): Self {
        return Self { count: 0 }
    }

    function add(mut self) {
        self.count += 1
    }
}

function main() {
    var c = Counter.new()
    c.add()
    c.add()
    println(c.count)
}
```

```
2
```

## Notes

- In `struct Counter`, `Self` is `Counter`.

## See also

- [`self`](self.md)
- [`struct`](struct.md)
- [Keywords](../keywords.md)
