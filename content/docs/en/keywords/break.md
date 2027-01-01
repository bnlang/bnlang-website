# break

`break` (Bangla: `থামুন`) leaves a loop at once.

## Form

```
break
```

## Example

```
function main() {
    for i in 0..10 {
        if i == 3 { break }
        println(i)
    }
}
```

```
0
1
2
```

## Notes

- It leaves the innermost loop.

## See also

- [`continue`](continue.md)
- [`for`](for.md)
- [Keywords](../keywords.md)
