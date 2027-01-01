# continue

`continue` (Bangla: `চলুন`) goes on with the next round of a loop.

## Form

```
continue
```

## Example

```
function main() {
    for i in 0..6 {
        if i % 2 == 0 { continue }
        println(i)
    }
}
```

```
1
3
5
```

## Notes

- The rest of this round is skipped.

## See also

- [`break`](break.md)
- [`for`](for.md)
- [Keywords](../keywords.md)
