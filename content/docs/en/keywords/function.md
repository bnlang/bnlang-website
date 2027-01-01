# function

`function` (Bangla: `ফাংশন`) makes a function: a named piece of code that takes values
(parameters) and may give one back.

## Form

```
function name(parameter: Type, ...): ReturnType {
    ...
}
```

Each parameter has a name and a type. The return type comes after `:`; without one, the
function gives nothing back. `return` gives the value.

## Examples

```
function add(a: int, b: int): int {
    return a + b
}

function greet(name: &str) {
    println("Hello, {name}")
}

function main() {
    greet("Mina")
    println(add(2, 3))
}
```

```
Hello, Mina
5
```

## What a function can return

| Return type | Means |
|---|---|
| (none) | nothing |
| `int`, `&str`, `Point`, ... | a value of that type |
| `int!` | an `int`, or an error: the function may fail |
| `!` | nothing, but the function may fail |
| `User?` | a `User`, or `null` |
| `never` | the function never returns (it stops the program) |

```
function parse(text: &str): int! {
    if text.isEmpty() { return error("no number") }
    return 1
}
```

## Methods

A function inside a `struct` is a method. One with `self` is called on a value; one without
is called on the type:

```
struct Point {
    x: int
    y: int

    function new(x: int, y: int): Point {
        return Point { x, y }
    }

    function sum(self): int {
        return self.x + self.y
    }
}

function main() {
    let p = Point.new(1, 2)
    println(p.sum())
}
```

`mut self` lets the method change the value; `move self` takes it.

## Functions as values

A function can be kept in a variable and passed to another function. `function(int): int`
is the type of a function that takes an `int` and returns one:

```
function twice(x: int): int { return x * 2 }

function apply(f: function(int): int, x: int): int {
    return f(x)
}

function main() {
    println(apply(twice, 21))
    println(apply((x) => x + 1, 41))
}
```

`(x) => x + 1` is a function without a name (a closure).

## Notes

- A program starts at the function `main`.
- A function is private to its file; `public function` makes it usable from other files.
- Functions can be written in any order: one may call another written below it.

## See also

- [`let`](let.md), [`var`](var.md): variables
- [Keywords](../keywords.md)
