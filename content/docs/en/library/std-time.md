# std.time

Time: measuring how long something takes, waiting, dates and time zones.

## Example

```
import std.time
import std.time { Duration }

function main(): ! {
    let start = time.now()
    time.sleepFor(Duration.millis(20))
    println(start.elapsedMillis() >= 20)
    let d = time.parseIso("2026-12-30T14:30:00+06:00")?
    println(d)
    println(d.formatAs("DD MMM YYYY, HH:mm"))
}
```

```
true
2026-12-30T08:30:00Z
30 Dec 2026, 08:30
```

## Notes

- `time.now()` is the computer's clock for measuring, not a date.
- `time.utcNow()` gives a `DateTime`; `formatAs` writes it as you like.

## See also

- [`std.task`](std-task.md)
- [All modules](../library.md)
