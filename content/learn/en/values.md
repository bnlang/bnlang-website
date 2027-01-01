# Values and variables

Programs work with **values**: numbers, text, true and false. In this chapter you compute
with values and keep them in **variables**.

## Values

```
function main() {
    println(42)
    println(3.5)
    println("Dhaka")
    println(true)
}
```

```
42
3.5
Dhaka
true
```

These are four kinds of values, four **types**:

| Value | Type | |
|---|---|---|
| `42` | `int` | a whole number |
| `3.5` | `f64` | a number with a fraction |
| `"Dhaka"` | `&str` | text |
| `true`, `false` | `bool` | yes or no |

## Computing

```
function main() {
    println(2 + 3)
    println(10 - 4)
    println(6 * 7)
    println(17 / 5)
    println(17 % 5)
    println(17.0 / 5.0)
}
```

```
5
6
42
3
2
3.4
```

`17 / 5` with whole numbers gives the whole part, `3`; `%` gives what is left, `2`. With
fractions, `17.0 / 5.0` is `3.4`.

## Variables

A variable is a name for a value. `let` makes one:

```
function main() {
    let price = 80
    let count = 5
    let total = price * count
    println(total)
}
```

```
400
```

Now the program reads like the problem: a price, a count, and their total.

## Values inside text

Put a variable, or any computation, inside `{ }` in a text:

```
function main() {
    let name = "Mina"
    let age = 21
    println("{name} is {age} years old.")
    println("Next year she will be {age + 1}.")
}
```

```
Mina is 21 years old.
Next year she will be 22.
```

## Variables that change

A `let` variable keeps its value. When a value must change, make it with `var`:

```
function main() {
    var savings = 1000
    savings = savings + 500
    savings += 250
    println("Savings: {savings}")
}
```

```
Savings: 1750
```

`savings += 250` is short for `savings = savings + 250`. Use `let` by default, and `var` only
when the value really changes: the reader then knows which values stay.

## Types stay the same

A variable keeps its type. A whole number and a fraction do not mix without saying so:

```
function main() {
    let count = 3
    let price = 2.5
    let total = count as f64 * price
    println(total)
}
```

```
7.5
```

`count as f64` turns the whole number `3` into the fraction `3.0`. Without it, bnl says the
two types do not match.

## Exercises

1. Make variables for the length and width of a room and print its area.
2. A shop sells pens at 15 taka each. Print the cost of 1, 2 and 10 pens, each on its own
   line, using a variable for the price.
3. Start a `var` at 0, add 5 to it three times, and print it after each change.
4. Convert 100 degrees Fahrenheit to Celsius: `(f - 32.0) * 5.0 / 9.0`.

Next: decisions, so the program does different things for different values.
