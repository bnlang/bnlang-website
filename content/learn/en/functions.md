# Functions

A function gives a piece of work a name, so it can be used again. It takes **parameters** and can give back a **result**.

## Parameters

Each parameter has a name and a type.

```
function greet(name: &str) {
    println("Hello, {name}!")
}

function main() {
    greet("Mina")
    greet("Raju")
}
```

```
Hello, Mina!
Hello, Raju!
```

## A result

The result's type comes after `:`; `return` gives it back.

```
function area(width: f64, height: f64): f64 {
    return width * height
}

function main() {
    let room = area(4.0, 3.5)
    println("The room is {room} square metres")
}
```

```
The room is 14.0 square metres
```

## Functions using functions

Small functions build bigger ones.

```
function isEven(n: int): bool {
    return n % 2 == 0
}

function countEven(limit: int): int {
    var count = 0
    for n in 1..=limit {
        if isEven(n) { count += 1 }
    }
    return count
}

function main() {
    println(countEven(10))
}
```

```
5
```

## Exercises

1. Write `max(a, b)` that gives the bigger of two numbers.
2. Write `celsius(f: f64): f64` and print 100 °F in Celsius.
3. Write `isPrime(n)` and print the primes below 30.

Next: lists and maps, to keep many values together.
