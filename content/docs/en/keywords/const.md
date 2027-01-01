# const

`const` (Bangla: `ধ্রুবক`) makes a constant: a value computed while compiling.

## Form

```
const NAME = value
const NAME: Type = value
```

## Example

```
const SECONDS_PER_DAY = 24 * 60 * 60

function main() {
    println(SECONDS_PER_DAY * 7)
}
```

```
604800
```

## Notes

- It is written at the top level, and may be used before the line that makes it.
- Its name is usually in capitals.

## See also

- [`static`](static.md)
- [`let`](let.md)
- [Keywords](../keywords.md)
