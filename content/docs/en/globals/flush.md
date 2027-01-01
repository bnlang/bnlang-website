# flush

`flush` (Bangla: `খালিকরুন`) sends what was written so far, now.

## Form

```
flush()
```

## Example

```
import std.time

function main() {
    for i in 1..=3 {
        print("{i}... ")
        flush()
        time.sleep(500)
    }
    println("go!")
}
```

```
1... 2... 3... go!
```

## Notes

- Output to a file or pipe is kept and sent in large parts, which is faster. The program flushes by itself when it ends, before reading input and before writing to standard error.

## See also

- [`print`](print.md)
- [All globals](../globals.md)
