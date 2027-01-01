# self

`self` (Bangla: `নিজ`) is the value a method is called on.

## Form

```
function read(self) { ... }
function change(mut self) { ... }
function take(move self) { ... }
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

- `self` reads the value, `mut self` changes it, `move self` takes it.
- A method without `self` is called on the type: `Counter.new()`.

## See also

- [`Self`](self-type.md)
- [`struct`](struct.md)
- [Keywords](../keywords.md)
