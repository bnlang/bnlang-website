# std.env

Environment variables and the current folder.

## Example

```
import std.env

function main() {
    let name = env.get("USERNAME") or { env.get("USER") or { string.from("someone") } }
    println(name.len() > 0)
    println(env.get("NO_SUCH_VARIABLE") == null)
}
```

```
true
true
```

## Notes

- `env.get` gives `null` for a variable that is not set.
- `env.set` changes it for this program and the programs it starts.

## See also

- [`std.process`](std-process.md)
- [All modules](../library.md)
