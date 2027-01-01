# unsafe

`unsafe` (Bangla: `অনিরাপদ`) marks code the compiler cannot check.

## Form

```
unsafe { ... }
```

## Example

```
function main() {
    let a = [10, 20, 30]
    let p = a.ptr()
    let second = unsafe { *p.add(1) }
    println(second)
}
```

```
20
```

## Notes

- Raw pointers, `static` variables and C functions need it.
- Keep `unsafe` blocks small: the rest of the program stays checked.

## See also

- [`static`](static.md)
- [`extern`](extern.md)
- [Keywords](../keywords.md)
