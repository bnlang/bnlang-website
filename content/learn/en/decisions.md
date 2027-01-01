# Decisions

A program often must choose: pass or fail, open or closed. In this chapter you make it
decide with `if`.

## if

```
function main() {
    let marks = 72
    if marks >= 40 {
        println("Passed")
    }
}
```

```
Passed
```

The code in `{ }` runs only when the **condition**, `marks >= 40`, is true. Change `marks` to
`30` and nothing is printed.

## else

`else` gives the code for when the condition is false:

```
function main() {
    let marks = 30
    if marks >= 40 {
        println("Passed")
    } else {
        println("Try again")
    }
}
```

```
Try again
```

## Many choices

`else if` checks one more condition, in order, until one is true:

```
function main() {
    let marks = 85
    if marks >= 80 {
        println("A+")
    } else if marks >= 70 {
        println("A")
    } else if marks >= 60 {
        println("B")
    } else {
        println("C")
    }
}
```

```
A+
```

Only the first true branch runs: 85 is also more than 70, but `A+` came first.

## Comparing

| | |
|---|---|
| `a == b` | equal |
| `a != b` | not equal |
| `a < b`, `a <= b` | less, less or equal |
| `a > b`, `a >= b` | greater, greater or equal |

Note `==` (compare) is not `=` (give a value). Text can be compared with `==` too:

```
function main() {
    let city = "Sylhet"
    if city == "Sylhet" {
        println("Welcome home!")
    }
}
```

## And, or, not

Join conditions with `&&` (and), `||` (or); turn one around with `!` (not):

```
function main() {
    let age = 20
    let hasTicket = true
    if age >= 18 && hasTicket {
        println("You may enter")
    }
    if !hasTicket || age < 18 {
        println("Sorry")
    }
}
```

```
You may enter
```

## if gives a value

An `if` can choose a value, too:

```
function main() {
    let temperature = 34
    let feeling = if temperature > 30 { "hot" } else { "pleasant" }
    println("It is {feeling} today.")
}
```

```
It is hot today.
```

## match

When one value has several cases, `match` lists them:

```
function main() {
    let day = 5
    let name = match day {
        1 => "Saturday"
        2 => "Sunday"
        3 => "Monday"
        4 => "Tuesday"
        5 => "Wednesday"
        6 => "Thursday"
        7 => "Friday"
        _ => "no such day"
    }
    println(name)
}
```

```
Wednesday
```

`_` means any other value. A `match` must cover every possible value, so bnl tells you when a
case is missing.

## Exercises

1. Print whether a number is even or odd (`n % 2 == 0` is true for even numbers).
2. Given a year, print whether it is a leap year: divisible by 4, but not by 100 unless
   also by 400.
3. Print the largest of three numbers `a`, `b` and `c`.
4. With `match`, print the Bangla name of a month from its number.

Next: loops, to repeat things without writing them again.
