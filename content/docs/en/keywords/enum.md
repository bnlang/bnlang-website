# enum

`enum` (Bangla: `গণন`) makes a type that is one of several variants, each with its own data.

## Form

```
enum Name {
    Variant(field: Type)
    Other
}
```

## Example

```
enum Shape {
    Circle(radius: f64)
    Square(side: f64)
}

function area(s: &Shape): f64 {
    return match s {
        .Circle(r) => 3.14 * r * r
        .Square(a) => a * a
    }
}

function main() {
    let shapes = [Shape.Circle(1.0), Shape.Square(2.0)]
    for s in shapes {
        println("{s}: {area(&s)}")
    }
}
```

```
Circle(radius: 1.0): 3.14
Square(side: 2.0): 4.0
```

## Notes

- [`match`](match.md) looks at which variant a value is.
- `.Variant` is enough when the type is known.

## See also

- [`match`](match.md)
- [`struct`](struct.md)
- [Keywords](../keywords.md)
