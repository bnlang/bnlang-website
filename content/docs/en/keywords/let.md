# let

`let` (Bangla: `ধরি`) makes a variable that cannot change: it gets a value once.

## Form

```
let name = value
let name: Type = value
```

The type is usually left out: it comes from the value. Write it when the value could be of
several types, or to make it clear.

## Examples

```
function main() {
    let name = "Mina"
    let age = 21
    let height: f64 = 1.62
    println("{name} is {age}, {height} m")
}
```

```
Mina is 21, 1.62 m
```

## It cannot change

```
let count = 0
count = 1        // error: `count` cannot change; make it with `var`
```

Use [`var`](var.md) for a variable that changes. Most variables never change, so `let` is the
one to reach for first: it tells the reader the value stays.

## A value from `if` or `match`

`if` and `match` give a value, so a `let` can take one of several:

```
function main() {
    let score = 72
    let grade = if score >= 60 { "pass" } else { "fail" }
    println(grade)
}
```

## Notes

- A variable exists from its `let` to the end of its block (`{ ... }`).
- A new `let` with the same name hides the old variable from there on.
- `let` takes the value: a value that is not copied (a `string`, a `List`) moves into the
  variable.

## See also

- [`var`](var.md)
- [Keywords](../keywords.md)
