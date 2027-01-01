# static

`static` (Bangla: `স্থির`) makes one variable for the whole program.

## Form

```
static NAME: Type = value
```

## Example

```
static CALLS: u32 = 0

function count() {
    unsafe { CALLS += 1 }
}

function main() {
    count()
    count()
    println(unsafe { CALLS })
}
```

```
2
```

## Notes

- Reading and writing it needs `unsafe { }`: the compiler cannot check who else uses it.
- Most programs need [`const`](const.md) instead.

## See also

- [`const`](const.md)
- [`unsafe`](unsafe.md)
- [Keywords](../keywords.md)
