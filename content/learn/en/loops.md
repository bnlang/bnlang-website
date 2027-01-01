# Loops

A loop repeats code. `for` goes over a range or the items of a list; `while` repeats while a condition holds.

## Over a range

`1..=5` is 1 to 5; `1..5` stops before 5.

```
function main() {
    for i in 1..=5 {
        println("{i} x 7 = {i * 7}")
    }
}
```

```
1 x 7 = 7
2 x 7 = 14
3 x 7 = 21
4 x 7 = 28
5 x 7 = 35
```

## Over items

```
function main() {
    let fruits = ["mango", "jackfruit", "lychee"]
    for fruit in fruits {
        println("I like {fruit}")
    }
}
```

```
I like mango
I like jackfruit
I like lychee
```

## While a condition holds

How many years until 1000 taka doubles at 10% a year?

```
function main() {
    var balance = 1000
    var years = 0
    while balance < 2000 {
        balance += balance / 10
        years += 1
    }
    println("{years} years: {balance}")
}
```

```
8 years: 2142
```

## break and continue

`continue` skips to the next round; `break` leaves the loop.

```
function main() {
    for n in 1..100 {
        if n % 2 == 0 { continue }
        if n > 9 { break }
        print("{n} ")
    }
    println("")
}
```

```
1 3 5 7 9 
```

## Exercises

1. Print the multiplication table of 9, from 1 to 10.
2. Add the numbers from 1 to 100 with a `for` loop.
3. With `while`, find the first power of 2 bigger than 1000.

Next: functions, to give a piece of work a name.
