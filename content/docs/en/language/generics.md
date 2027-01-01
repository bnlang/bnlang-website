# Generics

A function or type can take types as parameters, in `[...]`, and work the same for each.

## Example

```
function largest[T: Ord](a: T, b: T): T {
    if a > b { return a }
    return b
}

struct Pair[A, B] {
    first: A
    second: B
}

function main() {
    println(largest(3, 9))
    println(largest[u8](200, 100))
    let p = Pair { first: "rice", second: 70 }
    println("{p.first}: {p.second}")
}
```

```
9
200
rice: 70
```

## Notes

- `[T: Ord]` asks that `T` has `<` and `>`; `[T: Num + Copy]` asks for two interfaces.
- The types are usually found from the arguments; `largest[u8](200, 100)` writes them out.
- Each type used gets its own compiled copy, so generic code is as fast as written-out code.

## See also

- [Interfaces](interfaces.md)
- [Display, Eq, Ord, Copy](../builtins/interfaces.md)
