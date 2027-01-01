# panic

`panic` (Bangla: `আতঙ্ক`) stops the program at once.

## Form

```
panic(message)
```

## Example

```
function share(total: int, people: int): int {
    if people == 0 { panic("share: no people") }
    return total / people
}

function main() {
    println(share(100, 4))
    println(share(100, 0))
}
```

```
25
```

On standard error:

```
panic: share: no people at main.bnl:2:22
```

## Notes

- It writes `panic: message` and where, to standard error, and exits with code 101.
- It is for mistakes in the program; errors the program should handle are [`error`](error.md).

## See also

- [`assert`](assert.md)
- [`error`](error.md)
- [All globals](../globals.md)
