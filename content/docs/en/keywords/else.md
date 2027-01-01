# else

`else` (Bangla: `নাহলে`) gives the code for when the condition of an `if` is not true.

## Form

```
if condition {
    ...
} else if other {
    ...
} else {
    ...
}
```

## Example

```
function main() {
    let age = 15
    if age >= 18 {
        println("adult")
    } else {
        println("child")
    }
}
```

```
child
```

## Notes

- `else if` checks another condition.

## See also

- [`if`](if.md)
- [Keywords](../keywords.md)
