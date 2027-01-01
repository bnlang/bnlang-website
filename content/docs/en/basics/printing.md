# Printing values

`println` writes a value and a line break, `print` the value alone; `eprintln` and `eprint`
write to standard error.

## Any value

`print` and `println` take any value: numbers, text, structs, enums, arrays and lists. A
struct is shown with its name and fields. `{...}` puts any value inside text.

```
struct Point {
    x: int
    y: int
}

struct Login {
    user: &str
    @hidden
    password: &str
}

function main() {
    let p = Point { x: 1, y: 2 }
    println(p)
    println([1, 2, 3])
    println("at {p}")
    print("no line break, ")
    println("then one")

    let price = 3.14159
    println("{price:.2}")
    println("[{"Mina":8}]")
    println("[{42:>6}]")
    println("{7:03}")

    let login = Login { user: "mina", password: "secret" }
    println(login)
    eprintln("this goes to standard error")
}
```

```
Point { x: 1, y: 2 }
[1, 2, 3]
at Point { x: 1, y: 2 }
no line break, then one
3.14
[Mina    ]
[    42]
007
Login { user: mina, password: *** }
```

`this goes to standard error` goes to standard error, so it is not in the output above when
the output is sent to a file.

## Formats

After `:` inside `{...}`:

```
"{price:.2}"     // 3.14        digits after the point
"{name:10}"      // "Mina      " width: text to the left, numbers to the right
"{name:>10}"     // `>` right, `<` left, `^` centered
"{n:05}"         // 00042       zeros
"{x:8.3}"        // "   3.142"
```

## Hidden fields

A field marked `@hidden` is shown as `***`, so a password does not end up in a log.

## Your own way of showing

A type with `implement Display for T` is shown by its own `format(self, out: &mut string)`
method. Every other type is shown by what the compiler makes for it, only for the types that
are printed.

## See also

- [Literals](literals.md): text and `{...}`
- [Built-ins](../guides/builtins.md)
