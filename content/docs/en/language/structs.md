# Structs

A struct puts named fields together, with methods written inside it.

## Example

```
struct Point {
    x: int
    y: int

    function new(x: int, y: int): Point {
        return Point { x, y }
    }

    function sum(self): int {
        return self.x + self.y
    }

    function moveBy(mut self, dx: int) {
        self.x += dx
    }
}

function main() {
    var p = Point.new(1, 2)
    p.moveBy(5)
    println(p)
    println(p.sum())
}
```

```
Point { x: 6, y: 2 }
8
```

## Notes

- A method without `self` is called on the type: `Point.new(1, 2)`.
- `self` reads the value, `mut self` changes it, `move self` takes it.
- `Point { x, y }` is short for `Point { x: x, y: y }`.
- Fields and methods are private to their file unless marked `public`.

## See also

- [`struct`](../keywords/struct.md)
- [Interfaces](interfaces.md)
