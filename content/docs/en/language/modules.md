# Files and modules

Each `.bnl` file is a module. `import` uses another one: a file of the program, the library, or a package.

## Example

```
// shapes.bnl
public struct Square {
    public side: f64
}

public function area(s: &Square): f64 {
    return s.side * s.side
}

// main.bnl
import app.shapes
import app.shapes { Square }

function main() {
    println(shapes.area(&Square { side: 2.0 }))
}
```

```
4.0
```

## Notes

- A program's own files are `app.<name>`; the library's are `core.<name>`, `alloc.<name>` and `std.<name>`; a package's start with its name.
- `import app.shapes { Square }` brings `Square` in by itself.
- Only names marked `public` can be used from another file.

## See also

- [`import`](../keywords/import.md)
- [`public`](../keywords/public.md)
- [Packages](../guides/packages.md)
