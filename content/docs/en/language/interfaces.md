# Interfaces

An interface names methods a type must have; `implement` gives them for a type.

## Example

```
interface Shape {
    function area(self): f64
}

struct Square {
    side: f64
}

implement Shape for Square {
    function area(self): f64 {
        return self.side * self.side
    }
}

function describe[S: Shape](s: &S) {
    println("area {s.area()}")
}

function main() {
    describe(&Square { side: 3.0 })
}
```

```
area 9.0
```

## Notes

- Built-in types can implement interfaces too: `implement Shape for f64`.
- As a bound, `[S: Shape]`, a function takes any type that has the interface.
- The built-in interfaces (`Display`, `Eq`, `Ord`, `Copy` ...) are on their own page.

## See also

- [`interface`](../keywords/interface.md)
- [Display, Eq, Ord, Copy](../builtins/interfaces.md)
