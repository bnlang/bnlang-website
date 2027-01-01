# Enums

An enum is one of several variants; a variant can carry data, and the enum can have methods.

## Example

```
enum Shape {
    Circle(radius: f64)
    Rect(w: f64, h: f64)
    Empty

    function area(self): f64 {
        return match self {
            .Circle(r) => 3.0 * r * r
            .Rect(w, h) => w * h
            .Empty => 0.0
        }
    }
}

enum Color { Red, Green, Blue }

function main() {
    let shapes = [Shape.Circle(2.0), Shape.Rect(2.0, 3.0), Shape.Empty]
    for s in shapes {
        println(s.area())
    }
    println(Color.Blue as i64)
}
```

```
12.0
6.0
0.0
2
```

## Notes

- `match` must cover every variant.
- `.Rect(1.0, 2.0)` without the type's name works where the type is known.
- A variant without data `as i64` gives its position.
- Patterns can nest: `.Pair(.Number(a), .Number(b)) => a + b`.

## See also

- [`enum`](../keywords/enum.md)
- [`match`](../keywords/match.md)
