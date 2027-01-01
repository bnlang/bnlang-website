# Structs

A **struct** puts related values together under one name, with **methods** that work on them.

## Fields and methods

`self` is the value a method is called on. A method that changes it takes `mut self`, and the variable is a `var`.

```
struct Student {
    name: &str
    marks: int

    function passed(self): bool {
        return self.marks >= 40
    }

    function addBonus(mut self, points: int) {
        self.marks += points
    }
}

function main() {
    var s = Student { name: "Rina", marks: 38 }
    println(s)
    println(s.passed())
    s.addBonus(5)
    println("{s.name}: {s.marks}, passed: {s.passed()}")
}
```

```
Student { name: Rina, marks: 38 }
false
Rina: 43, passed: true
```

## Exercises

1. Make a `Rectangle` struct with `width` and `height`, and an `area()` method.
2. Add a `scale(mut self, by: f64)` method that grows it.

Next: enums, for a value that is one of several kinds.
