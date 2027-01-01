# Interfaces: Display, Eq, Ord, Copy

The built-in interfaces: what a type can do.

## Methods

| | |
|---|---|
| `Display` | can be shown as text |
| `Eq` | `==`, `!=` |
| `Ord` | `<`, `<=`, `>`, `>=` |
| `Num` | `+`, `-`, `*`, `/`, `%` |
| `Copy` | copied instead of moved |
| `Send` | may go to another thread |

## Example

```
struct Money {
    taka: int
}

implement Display for Money {
    function format(self, out: &mut string) {
        out.push("৳{self.taka}")
    }
}

function largest[T: Ord](a: T, b: T): T {
    if a > b { return a }
    return b
}

function main() {
    println(Money { taka: 250 })
    println(largest(3, 9))
    println(largest('a', 'z'))
    println(Money { taka: 5 } == Money { taka: 5 })
}
```

```
৳250
9
z
true
```

## Notes

- Every type has `Display`; `implement Display for T` gives your own form.
- Structs and enums get `Eq` when all their parts have it.
- They are used as bounds: `function largest[T: Ord](a: T, b: T): T`.

## See also

- [`interface`](../keywords/interface.md)
- [`implement`](../keywords/implement.md)
- [All builtins](../builtins.md)
