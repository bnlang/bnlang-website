# std.random

Random numbers from the operating system: good for keys and tokens as well as games.

## Example

```
import std.random

function main() {
    let roll = random.below(6) + 1
    println(roll >= 1 && roll <= 6)
    println(random.bytes(16).len())
}
```

```
true
16
```

## Notes

- `below(n)` gives 0 to n - 1, every one as likely.
- On a microcontroller they come from the chip's generator, which its package gives.

## See also

- [All modules](../library.md)
