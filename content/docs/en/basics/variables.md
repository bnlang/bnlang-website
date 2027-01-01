# Variables and constants

Names for values: `let` for one that stays, `var` for one that changes, `const` and `static`
for the whole program.

## let and var

```
let name = "Mina"          // cannot change
var count = 0              // can change
count += 1
let big: i64 = 1 << 40     // with a type
```

The type is usually left out: it comes from the value. Write it after `:` when the value
could be of several types, or to make it clear.

Most variables never change, so reach for `let` first: it tells the reader the value stays.
Changing a `let` is an error, and the compiler says how to fix it:

```
error: cannot change `count`
 --> main.bnl:3:5
  |
3 |     count = 1
  |     ^^^^^ `count` was declared with `let`
  = help: declare it with `var count = ...` to make it changeable
```

## Constants

`const` is a value computed while compiling. It is written at the top level, in any order,
and its name is usually in capitals. `static` is one variable for the whole program; reading
and writing it needs `unsafe { }`, so most programs use `const`.

```
const LIMIT = 100          // computed while compiling; any order at the top level
static CALLS: u32 = 0      // one for the whole program; read and written in `unsafe { }`
```

## Scope and hiding

A variable exists from where it is made to the end of its block. A new `let` with the same
name hides the old one from there on, which is handy when a value changes its type:

```
const LIMIT = 3

function main() {
    let name = "Mina"
    var count = 0
    for i in 0..LIMIT {
        count += i
    }
    println("{name}: {count}")

    let height: f64 = 1.62
    println(height)

    let score = "72"
    let score = score.parseInt().or(0)   // a new `score`, hiding the text one
    println(score + 1)
}
```

```
Mina: 3
1.62
73
```

## See also

- [`let`](../keywords/let.md), [`var`](../keywords/var.md)
- [Types](types.md)
- [Memory](../guides/memory.md): what happens to a value that is not copied.
