# std.args

Reading the command line: options such as `--verbose`, `-v` and `--out file`, and the other arguments.

## Example

```
import std.args

function main() {
    var a = args.parse()
    let verbose = a.flag("verbose", "v")
    let out = a.value("out", "o") or { string.from("a.txt") }
    println("verbose {verbose}, out {out}")
    for file in a.rest() {
        println("file {file}")
    }
}
```

`bnl run main.bnl -- -v --out b.txt x.bnl`:

```
verbose true, out b.txt
file x.bnl
```

## Notes

- `--` ends the options: what follows is in `rest()` even if it starts with `-`.
- `unknown()` gives an option the program did not ask for.

## See also

- [`std.process`](std-process.md)
- [All modules](../library.md)
