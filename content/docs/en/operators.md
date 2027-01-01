# Operators

The signs that compute with values: `+`, `==`, `&&` and the rest.

Each group has its own page, with an example: [Arithmetic](operators/arithmetic.md), [Comparison](operators/comparison.md), [Logic](operators/logic.md), [Bits](operators/bits.md), [Assignment](operators/assignment.md), [Ranges](operators/ranges.md), [Errors: `?` and `or`](operators/errors.md), [References: `&` and `*`](operators/references.md).

## Arithmetic

| | | |
|---|---|---|
| `+` | add | `2 + 3` is `5` |
| `-` | subtract | `5 - 3` is `2` |
| `*` | multiply | `4 * 3` is `12` |
| `/` | divide | `7 / 2` is `3` (whole numbers), `7.0 / 2.0` is `3.5` |
| `%` | remainder | `7 % 2` is `1` |
| `-x` | negative | `-x` |

Both sides have the same type: `2 + 1.5` is an error; write `2.0 + 1.5`, or convert with
`as` ([Conversion](#conversion)).

A whole number that goes past its type's range stops the program (a panic): a `u8` that is
`255` does not quietly become `0` when `1` is added. Dividing a whole number by zero stops it too.

## Comparison

| | |
|---|---|
| `==` | equal |
| `!=` | not equal |
| `<`, `<=` | less, less or equal |
| `>`, `>=` | greater, greater or equal |

The result is a `bool`. Numbers, characters, `bool`s and text can be compared with `==`;
numbers and characters with `<` and the rest.

```
function main() {
    let name = "Mina"
    println(name == "Mina")
    println(3 < 2)
}
```

```
true
false
```

## Logic

| | | |
|---|---|---|
| `&&` | and | true when both are |
| `\|\|` | or | true when either is |
| `!` | not | `!true` is `false` |

`&&` and `||` stop as soon as the answer is known: in `a && b`, `b` is not computed when `a`
is false.

## Bits

| | |
|---|---|
| `&` | and |
| `\|` | or |
| `^` | exclusive or |
| `<<`, `>>` | shift left, right |
| `!` | flip every bit of a whole number (`!0` is all ones) |

## Assignment

`=` gives a [`var`](keywords/var.md) a new value. Each arithmetic and bit operator has a
form that changes the variable: `x += 1` is `x = x + 1`.

```
= += -= *= /= %= &= |= ^= <<= >>=
```

Bnlang has no `++` or `--`: write `i += 1`.

## Ranges

| | |
|---|---|
| `a..b` | from `a` up to `b`, without `b` |
| `a..=b` | from `a` to `b`, with `b` |

Ranges are used in [`for`](keywords/for.md) loops, in `match` (`4..=9 => ...`) and for parts
of a list or text (`items[1..3]`).

## Conversion

`as` converts a number to another number type, or between characters and numbers:

```
function main() {
    let n = 7
    let x = n as f64 / 2.0
    let code = 'A' as u32
    println("{x} {code}")
}
```

```
3.5 65
```

## Errors: `?` and `or`

After a call that may fail (`T!`) or give `null` (`T?`):

| | |
|---|---|
| `f()?` | the value; if it failed, return the error from this function |
| `f() or { value }` | the value; if it failed or is `null`, this value instead |
| `f() or err { ... }` | the same, with the error named `err` |

## References: `&` and `*`

| | |
|---|---|
| `&x` | lend `x` to read |
| `&mut x` | lend `x` to change |
| `*r` | the value a reference points to |

## Order

From the first computed to the last; `a + b * c` is `a + (b * c)`. Parentheses change the
order: `(a + b) * c`.

1. `?`, calls, `.field`, `[index]`
2. `-x`, `!x`, `&x`, `*x`
3. `as`
4. `*`, `/`, `%`
5. `+`, `-`
6. `<<`, `>>`
7. `&`
8. `^`
9. `|`
10. `==`, `!=`, `<`, `<=`, `>`, `>=`
11. `&&`
12. `||`
13. `or`, which ends the expression: `(f() or { 0 }) + 1` needs the parentheses

Comparisons cannot be chained: write `a < b && b < c`, not `a < b < c`.
