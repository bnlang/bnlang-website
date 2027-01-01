# std.command

Starting other programs: arguments, folder, environment, input and output, time limits.

## Example

```
import std.process { Command }

function main(): ! {
    let r = Command.new("git").args(&["--version"]).output()?
    println(r.success())
    println(r.outText().startsWith("git version"))
}
```

With git installed:

```
true
true
```

## Notes

- `std.process` gives these names too: `import std.process { Command }`.
- `.timeout(...)` kills a program that takes too long; `process.shell("...")` runs a shell line.

## See also

- [`std.process`](std-process.md)
- [All modules](../library.md)
