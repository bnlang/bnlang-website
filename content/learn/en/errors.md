# Errors

A function that can fail says so in its type: `i64!` is an `i64` or an error. The caller then decides what to do.

## Fail, pass on, handle

`return error(...)` fails. `?` passes the error to the caller. `or { ... }` and `or err { ... }` handle it right there.

```
function divide(a: i64, b: i64): i64! {
    if b == 0 { return error("cannot divide by zero") }
    return a / b
}

function average(total: i64, count: i64): i64! {
    let result = divide(total, count)?
    return result
}

function main() {
    println(average(300, 4) or { 0 })
    let avg = average(300, 0) or err {
        println("no average: {err}")
        return
    }
    println(avg)
}
```

```
75
no average: cannot divide by zero
```

## Exercises

1. Write `parsePercent(text: &str): i64!` that fails when the number is not between 0 and 100.
2. Read a number from text with `parseInt()`, and print a message when it is not one.

Next: ownership, how Bnlang keeps memory safe.
