# Tests

A function marked `@test` is a test. `bnl test` runs every test, each on its own, and says which failed.

## Writing tests

`assert` checks a condition.

```
function add(a: int, b: int): int {
    return a + b
}

function average(items: &[]int): int {
    var total = 0
    for n in items { total += n }
    return total / items.len() as int
}

function main() {
    println(add(2, 3))
}

@test
function addsNumbers() {
    assert(add(2, 3) == 5)
    assert(add(-1, 1) == 0)
}

@test
function averagesMarks() {
    assert(average(&[70, 80, 90]) == 75)
}
```

```
bnl test
```

```
running 2 tests
test main.addsNumbers ... ok
test main.averagesMarks ... ok

2 passed, 0 failed
```

## A failing test

If `averagesMarks` expected `75`, `bnl test` would say where:

```
running 2 tests
test main.addsNumbers ... ok
test main.averagesMarks ... FAILED
    panic: assert failed: main.bnl:23: average(&[70, 80, 90]) == 75

1 passed, 1 failed
```

## Exercises

1. Write tests for the `max` and `isPrime` functions of chapter 5.
2. Make a test fail on purpose, read the message, then fix it.

Next: threads, to do several things at once.
