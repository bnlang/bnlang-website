# import

`import` (Bangla: `আমদানি`) uses another module: of the library, a package, or a file of the program.

## Form

```
import std.fs
import std.time { Duration }
import core.text as t
```

## Example

```
import std.time { Duration }
import core.text

function main() {
    let d = Duration.seconds(2)
    println(d)
    println(text.words("one two three").len())
}
```

```
2s
3
```

## Notes

- `import std.fs` gives the name `fs`; `{ Duration }` brings names in to use them alone.
- `as` gives the module another name.

## See also

- [`public`](public.md)
- [`as`](as.md)
- [Packages](../guides/packages.md)
- [Keywords](../keywords.md)
