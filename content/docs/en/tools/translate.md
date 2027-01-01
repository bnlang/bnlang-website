# bnl translate

`bnl translate` turns the keywords and library names of code into Bangla or English.

## Form

```
bnl translate --to bn|en [files or folders]
```

## Example

```text
function add(a: i32, b: i32): i32 {
    return a + b
}

function main() {
    println(add(2, 3))
}
```

```
bnl translate --to bn main.bnl
```

```text
ফাংশন add(a: i32, b: i32): i32 {
    ফেরত a + b
}

ফাংশন main() {
    লাইনলিখুন(add(2, 3))
}
```

## Notes

- It prints one file; `--write` changes the files.
- Your own names stay as they are, and so do text and comments.
- Both forms are the same program: a file may even mix them.

## See also

- [`bnl fmt`](fmt.md)
- [Keywords](../keywords.md)
- [The bnl command](../tools.md)
