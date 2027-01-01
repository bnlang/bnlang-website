# eprintln

`eprintln` (Bangla: `ত্রুটিলাইনলিখুন`) writes a value to standard error, then a line break.

## Form

```
eprintln(value)
```

## Example

```
import std.fs

function main() {
    let data = fs.readFile("settings.txt") or err {
        eprintln("cannot read the settings: {err}")
        return
    }
    println(data.len())
}
```

On standard error:

```
cannot read the settings: cannot open settings.txt: file not found
```

## Notes

- Use it for warnings and errors, so they do not mix with the program's output.

## See also

- [`eprint`](eprint.md)
- [`println`](println.md)
- [All globals](../globals.md)
