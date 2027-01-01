# std.term

The terminal: whether output goes to one, its size, colors, and reading a password.

## Example

```
import std.term

function main() {
    println(term.green("done"))
    println(term.isTerminal(1))
}
```

When the output goes to a file or another program (no colors):

```
done
false
```

## Notes

- Colors are left out when output is not a terminal or `NO_COLOR` is set.
- `readPassword` reads a line without showing it.

## See also

- [All modules](../library.md)
