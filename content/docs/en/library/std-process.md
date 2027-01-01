# std.process

The running program: its arguments, and ending it with an exit code.

## Example

```
import std.process

function main() {
    let args = process.args()
    if args.len() < 2 {
        eprintln("usage: tool FILE")
        process.exit(2)
    }
    println("file: {args.at(1)}")
}
```

`bnl run main.bnl -- data.txt`:

```
file: data.txt
```

## Notes

- `args.at(0)` is the program itself.
- Returning from `main` is the usual way to end; `exit` is for stopping from deep inside.

## See also

- [`std.args`](std-args.md)
- [`std.command`](std-command.md)
- [All modules](../library.md)
