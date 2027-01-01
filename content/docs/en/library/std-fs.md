# std.fs

Files and folders: reading and writing whole files, making and deleting folders.

## Example

```
import std.fs

function main(): ! {
    fs.writeFile("notes.txt", "buy rice\n")?
    fs.appendFile("notes.txt", "call Raju\n")?
    print(fs.readFile("notes.txt")?)
    println(fs.exists("notes.txt"))
    fs.remove("notes.txt")?
}
```

```
buy rice
call Raju
true
```

## Notes

- Error messages name the path: `cannot open notes.txt: file not found`.
- `File.open` and `File.create` read and write a piece at a time.

## See also

- [`std.path`](std-path.md)
- [`core.io`](core-io.md)
- [All modules](../library.md)
