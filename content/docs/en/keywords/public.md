# public

`public` (Bangla: `প্রকাশ্য`) makes a function, type, field or method visible to other files.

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

- Without `public`, a name is seen only in its own file.
- A program's own files are imported as `app.<name>`: `import app.shapes`.
- A package shows only its public names to programs that use it.

## See also

- [`import`](import.md)
- [Packages](../guides/packages.md)
- [Keywords](../keywords.md)
