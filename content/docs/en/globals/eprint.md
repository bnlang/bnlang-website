# eprint

`eprint` (Bangla: `ত্রুটিলিখুন`) writes a value to standard error, without a line break.

## Form

```
eprint(value)
```

## Example

```
function main() {
    eprint("warning: ")
    eprint("disk almost full\n")
    println("saved")
}
```

```
saved
```

On standard error:

```
warning: disk almost full
```

## Notes

- Standard error is for messages, not results: it is not sent to a file with `>`.

## See also

- [`eprintln`](eprintln.md)
- [`print`](print.md)
- [All globals](../globals.md)
