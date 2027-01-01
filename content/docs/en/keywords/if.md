# if

`if` (Bangla: `যদি`) runs code only when a condition is true. `else` (`নাহলে`) gives the code
for when it is not.

## Form

```
if condition {
    ...
} else if other {
    ...
} else {
    ...
}
```

The condition must be a `bool`. The braces are always written; parentheses around the
condition may be.

## Examples

```
function main() {
    let x = -4
    if x > 0 {
        println("positive")
    } else if x < 0 {
        println("negative")
    } else {
        println("zero")
    }
}
```

```
negative
```

## `if` gives a value

Each branch's last value is the value of the whole `if`:

```
function main() {
    let x = 7
    let kind = if x % 2 == 0 { "even" } else { "odd" }
    println(kind)
}
```

Both branches must give the same type, and the `else` is needed.

## `if let`

`if let` runs code only when a value is there (not `null`), with the value named:

```
import std.env

function main() {
    if let home = env.get("HOME") {
        println("home: {home}")
    } else {
        println("no HOME")
    }
}
```

## Conditions

Conditions are made with comparisons (`==`, `!=`, `<`, `<=`, `>`, `>=`) and joined with `&&`
(and), `||` (or) and `!` (not):

```
if age >= 18 && hasTicket { ... }
if !list.isEmpty() { ... }
```

A number is not a condition: write `if n != 0`, not `if n`.

## See also

- [`for`](for.md)
- [Operators](../operators.md)
- [Keywords](../keywords.md)
