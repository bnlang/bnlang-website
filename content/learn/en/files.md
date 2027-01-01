# Files

`std.fs` reads and writes files. Each call can fail (no file, no permission), so it gives a `!` result.

## Writing and reading

`writeFile` makes the file, `appendFile` adds to its end, `readFile` reads it all. `main(): !` lets `main` use `?`.

```
import std.fs

function main(): ! {
    fs.writeFile("notes.txt", "buy rice\ncall Raju\n")?
    fs.appendFile("notes.txt", "pay the bill\n")?

    let text = fs.readFile("notes.txt")?
    var n = 1
    for line in text.lines() {
        println("{n}. {line}")
        n += 1
    }
}
```

```
1. buy rice
2. call Raju
3. pay the bill
```

## Exercises

1. Count the lines and words of a file.
2. Keep a list of names in a file, one per line, and print them sorted.

Next: tests, to check that code keeps working.
