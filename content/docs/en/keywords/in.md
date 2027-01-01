# in

`in` (Bangla: `মধ্যে`) names what a `for` loop goes over.

## Form

```
for name in range-or-items { ... }
```

## Example

```
function main() {
    for i in 1..4 {
        println(i)
    }
    for name in ["Mina", "Raju"] {
        println(name)
    }
}
```

```
1
2
3
Mina
Raju
```

## Notes

- A range: `0..5` (0 to 4), `1..=5` (1 to 5). Items: an array, a list, a map.

## See also

- [`for`](for.md)
- [Keywords](../keywords.md)
