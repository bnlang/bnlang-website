# assert

`assert` (Bangla: `নিশ্চিতকরুন`) stops the program if a condition is false, saying where.

## Form

```
assert(condition)
```

## Example

```
function main() {
    let total = 2 + 2
    assert(total == 4)
    println("total is fine")
    assert(total == 5)
    println("not reached")
}
```

```
total is fine
```

On standard error:

```
panic: assert failed: main.bnl:5: total == 5
```

## Notes

- Tests (`bnl test`) use it to check results.

## See also

- [`panic`](panic.md)
- [All globals](../globals.md)
