# bnl run

`bnl run` builds a program and runs it.

## Form

```
bnl run [file] [-- arguments]
```

## Example

```
bnl run
```

```
Hello from hello!
2 + 3 = 5
```

Arguments for the program go after `--`:

```
import std.args

function main() {
    for a in args.parse().rest() {
        println("got {a}")
    }
}
```

```
bnl run args.bnl -- one two
```

```
got one
got two
```

## Notes

- With no file it runs `main.bnl` of this folder.
- `--release` runs the optimized build.
- For a microcontroller target it copies the program to the board.

## See also

- [`bnl build`](build.md)
- [The bnl command](../tools.md)
