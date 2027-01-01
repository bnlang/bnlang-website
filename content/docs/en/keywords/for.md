# for

`for` (Bangla: `প্রতি`) repeats code: once for each number of a range, or each item of a list.
`in` (`মধ্যে`) comes between the loop's variable and what it goes over.

## Form

```
for name in range-or-items {
    ...
}
```

## Over a range

```
function main() {
    for i in 0..5 {
        println(i)
    }
}
```

```
0
1
2
3
4
```

`a..b` goes from `a` up to `b`, without `b`. `a..=b` includes `b`: `1..=10` is 1 to 10.

## Over items

```
function main() {
    let names = ["Mina", "Rafi", "Tama"]
    for name in names {
        println("Hello, {name}")
    }
    for i, name in names {
        println("{i}: {name}")
    }
}
```

`for i, x in items` gives each item with its position, from 0. Arrays, slices and `List`s
can be gone over; `for x in &mut items` lets the loop change them.

## Until `break`

`for` without a range loops until a `break`:

```
function main() {
    var n = 1
    for {
        n *= 2
        if n > 100 { break }
    }
    println(n)
}
```

```
128
```

`continue` (`চলুন`) skips to the next round; `break` (`থামুন`) leaves the loop.

## Other steps

For a step other than 1, or counting down, use `while`:

```
var i = 10
while i > 0 {
    println(i)
    i -= 2
}
```

## Notes

- The loop's variable exists only inside the loop.
- `for` also has the Bangla spelling `জন্য` in `implement Show for Point`; that is a
  different use of the word.

## See also

- [`if`](if.md)
- [`var`](var.md)
- [Ranges in Operators](../operators.md#ranges)
- [Keywords](../keywords.md)
