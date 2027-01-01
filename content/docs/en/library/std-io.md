# std.io

Reading what the user types (standard input), and the console as streams.

## Example

```
import std.io

function main() {
    print("your name: ")
    if let name = io.readLine() {
        println("hello {name}")
    }
}
```

With `Mina` as its input (`echo Mina | bnl run`):

```
your name: hello Mina
```

## Notes

- `readLine` gives `null` when the input has ended.
- Bangla typed in the Windows console comes as UTF-8 too.
- Writing is `print` and `println`.

## See also

- [`print`](../globals/print.md)
- [`core.io`](core-io.md)
- [All modules](../library.md)
