# @chip

`@chip` (Bangla: `@চিপ`) compiles a declaration only for one microcontroller chip.

## Form

```
@chip("rp2040")
```

## Example

```
@chip("rp2040")
const LED_PIN: u32 = 25

@chip("!rp2040")
const LED_PIN: u32 = 13

function main() {
    println("LED on pin {LED_PIN}")
}
```

On a computer (not the chip):

```
LED on pin 13
```

## Notes

- The chip is the one of `--target`: `bnl build --target rp2040` (a chip file from a package, here `rp`).
- `!` means every other target: `@chip("!rp2040")`.

## See also

- [`@os`](os.md)
- [Microcontrollers](../guides/microcontrollers.md)
- [All attributes](../attributes.md)
