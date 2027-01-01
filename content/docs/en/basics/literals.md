# Literals

Values written straight into the code: numbers, characters, text, `true`, `false` and `null`.

## Numbers

```
42          1_000_000         ৪২              // whole numbers; `_` groups digits; Bangla digits
0xFF        0o17              0b1010_1010     // hexadecimal, octal, binary
42u8        255_u8            -128i8          // with a type
3.14        1e9               2.5e-3          // floating point (f64 unless the type says f32)
1.5f32
```

A whole number with nothing to fit is an `int`; a number with a point is an `f64`. A
number takes the type its use needs: in `let small: u8 = 200`, `200` is a `u8`.

## Characters

A `char` is one Unicode character, in single quotes: `'a'`, `'ক'`, `'\n'`.

## Text

Text goes in double quotes. `{...}` puts a value inside it, and the value can be any
expression:

```
"name: {name}, next year {age + 1}"           // a value inside text
"{{braces}}"                                  // `{{` and `}}` are the braces themselves
r"C:\path\{no holes}"                          // raw: no escapes, no `{...}`
r#"raw with "quotes""#                         // raw, may contain `"`
```

Escapes: `\n` (new line), `\t` (tab), `\r`, `\0`, `\\`, `\"`, `\'`, `\{`, `\}`, and
`\u{0985}` for any Unicode character. A string may span several lines; the line breaks are
part of it.

## true, false and null

`true` and `false` are the two `bool` values. `null` is "no value", for a variable whose type
allows it (`T?`).

## Try them

```
function main() {
    println(1_000_000)
    println(৪২ + 8)
    println(0xFF)
    println(0b1010)
    let small = 200u8
    println(small)
    println(2.5e-3)
    println('ক')
    let name = "Mina"
    println("Hello, {name}! Next year: {20 + 1}")
    println("{{braces}}")
    println(r"C:\path\{no holes}")
    println("one\ttwo")
    println(true)
}
```

```
1000000
50
255
10
200
0.0025
ক
Hello, Mina! Next year: 21
{braces}
C:\path\{no holes}
one	two
true
```

## See also

- [Types](types.md)
- [Printing values](printing.md): formats such as `{price:.2}`.
