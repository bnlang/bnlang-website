# struct

`struct` (Bangla: `গঠন`) makes a type with named fields, and methods.

## Form

```
struct Name {
    field: Type
    ...
    function method(self) { ... }
}
```

## Example

```
struct Point {
    x: i32
    y: i32

    function sum(self): i32 {
        return self.x + self.y
    }
}

function main() {
    let p = Point { x: 3, y: 4 }
    println(p)
    println(p.sum())
}
```

```
Point { x: 3, y: 4 }
7
```

## Notes

- A value is made with `Name { field: value }`.
- Fields and methods are private to their file unless marked [`public`](public.md).

## See also

- [`enum`](enum.md)
- [`self`](self.md)
- [`implement`](implement.md)
- [Keywords](../keywords.md)
