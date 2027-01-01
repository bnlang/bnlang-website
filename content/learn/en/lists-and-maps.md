# Lists and maps

A **list** keeps values in order; a **map** finds a value by its key.

## Lists

`push` adds to the end, `len()` counts, `list[i]` reads one item (from 0).

```
function main() {
    var marks: List[int] = [72, 85, 64]
    marks.push(90)
    println(marks)
    println("{marks.len()} marks, the first is {marks[0]}")

    var total = 0
    for m in marks {
        total += m
    }
    println("Total: {total}")
}
```

```
[72, 85, 64, 90]
4 marks, the first is 72
Total: 311
```

## Maps

`map[key] = value` sets a value. `map[key]` may find nothing, so it gives a `T?`: use `if let`, or `or { ... }` for a value in its place.

```
function main() {
    var capitals: Map[&str, &str] = [:]
    capitals["Bangladesh"] = "Dhaka"
    capitals["Nepal"] = "Kathmandu"

    if let city = capitals["Bangladesh"] {
        println("The capital is {city}")
    }
    let unknown = capitals["Mars"] or { "unknown" }
    println(unknown)
    println("{capitals.len()} countries")
}
```

```
The capital is Dhaka
unknown
2 countries
```

## Exercises

1. Keep five temperatures in a list and print the highest.
2. Count how many times each word appears in a sentence, with a `Map[&str, int]`.

Next: structs, to make your own types.
