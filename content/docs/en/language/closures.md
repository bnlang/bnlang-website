# Closures

A closure is a function written as a value: `(x) => x * 2`. It can be passed to and returned from functions.

## Example

```
function apply(f: function(int): int, x: int): int {
    return f(x)
}

function adder(n: int): function(int): int {
    return move (x) => x + n
}

function main() {
    let double = (x: int) => x * 2
    println(double(21))
    println(apply((x) => x + 1, 41))
    let addTen = adder(10)
    println(addTen(5))
}
```

```
42
42
15
```

## Notes

- `function(int): int` is the type of a function taking an `int` and giving an `int`.
- `move` makes the closure own what it uses, so it can outlive the function that made it.
- A body in `{ }` uses `return`: `(x: int) => { return x * 2 }`.

## See also

- [Functions](functions.md)
- [`move`](../keywords/move.md)
