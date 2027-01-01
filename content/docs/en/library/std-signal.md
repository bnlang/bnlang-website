# std.signal

Stopping cleanly on Ctrl+C or a stop request from the system.

## Example

```
import std.signal
import std.time

function main() {
    var rounds = 0
    while !signal.stopRequested() && rounds < 3 {
        rounds += 1
        time.sleep(10)
    }
    println("stopped after {rounds} rounds")
}
```

```
stopped after 3 rounds
```

## Notes

- Without it, Ctrl+C ends the program at once; with it, the program is told and ends itself.
- A second Ctrl+C ends it at once.
- `waitForStop()` waits; `await signal.stopped()` is the async form.

## See also

- [All modules](../library.md)
