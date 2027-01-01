# Functions

A function has a name, parameters with their types, and the type of its result after `:`.

## Example

```
function add(a: int, b: int): int {
    return a + b
}

function greet(name: &str) {
    println("Hello, {name}")
}

function half(n: int): int! {
    if n % 2 != 0 { return error("{n} is odd") }
    return n / 2
}

function main() {
    println(add(2, 3))
    greet("Mina")
    println(half(10) or { 0 })
}
```

```
5
Hello, Mina
5
```

## Notes

- No result type: the function returns nothing.
- `T!` may fail, `T?` may give `null`, `!` returns nothing but may fail, `never` never returns.
- `main` returns nothing, `i32` (the exit code), `!` or `i32!`.

## See also

- [`function`](../keywords/function.md)
- [Closures](closures.md)
