# Types

Every value has a type, known while compiling. Most of the time the compiler works it out;
write it where it helps.

## Numbers, characters and truth

| Type | | Size |
|---|---|---|
| `i8` `i16` `i32` `i64` `i128` | whole numbers with a sign | 8 to 128 bits |
| `u8` `u16` `u32` `u64` `u128` | whole numbers from 0 | 8 to 128 bits |
| `isize` `usize` | whole numbers the size of an address: positions, lengths | 64 bits on 64-bit systems, 32 on 32-bit |
| `f32` `f64` | floating point | 32, 64 bits |
| `bool` | `true` or `false` | 1 byte |
| `char` | one Unicode character: `'a'`, `'ক'` | 32 bits |

Shorter names: `int` is `isize`, `uint` is `usize`, `byte` is `u8`, `float` is `f64`.

## Text

`&str` is text (UTF-8) that the program reads: a literal such as `"Rina"`, or part of other
text. `string` is text the program owns and can grow. A `&string` is taken where a `&str` is
wanted.

## Working out the type

```
function main() {
    let count = 10          // int
    let ratio = 0.5         // f64
    let small: u8 = 200
    let letter: char = 'অ'
    let ready: bool = true
    let name: &str = "Rina"
    println("{count} {ratio} {small} {letter} {ready} {name}")

    let half = count as f64 * ratio
    println(half)
    let big = small as int + 100
    println(big)
}
```

```
10 0.5 200 অ true Rina
5.0
300
```

With nothing to fit, a whole number is an `int` and a number with a point an `f64`.

## Converting

Types do not mix by themselves: `2 + 1.5` is an error.

```
error: mismatched types: an integer + a float number
 --> main.bnl:2:17
  |
2 |     let price = 2 + 1.5
  |                 ^^^^^^^
  = help: convert one side with `as`, e.g. `x as {integer}`
```

`as` converts between number types (`count as f64`, `small as int`). A whole number that
goes past its type's range stops the program, so a `u8` that is `255` does not quietly
become `0`.

## Made from other types

| Written | | Example |
|---|---|---|
| `[N]T` | an array: N values, a fixed number | `[4]i32`, `[0; 4]` |
| `&T` / `&mut T` | a reference: borrowing to read / to change | `&name`, `&mut count` |
| `T?` | a `T`, or `null` | `User?` |
| `T!` | a `T`, or an `Error` | `string!` |
| `List[T]`, `Map[K, V]` | a list, a map | `List[string]` |

Structs and enums are types you make yourself: see [Structs](../guides/syntax.md#structs)
and [Enums](../guides/syntax.md#enums).

## See also

- [Built-ins](../guides/builtins.md#types): every type and its methods.
- [Operators](../operators.md)
