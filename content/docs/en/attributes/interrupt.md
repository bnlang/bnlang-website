# @interrupt

`@interrupt` (Bangla: `@বাধা`) makes a function a microcontroller's interrupt handler: the hardware calls it.

## Form

```
@interrupt("Name")
function name() { ... }
```

## Example

```
static TICKS: u32 = 0

@interrupt("SysTick")
function tick() {
    unsafe { TICKS += 1 }
}

function main() {
    while true { }
}
```

Build it for a Cortex-M chip:

```
bnl build --target thumbv6m-none main.bnl
```

## Notes

- Cortex-M names: `SysTick`, `HardFault`, `PendSV` ..., and `IRQ0` to `IRQ239` for the chip's own.
- The function is put in the chip's vector table.

## See also

- [`static`](../keywords/static.md)
- [Microcontrollers](../guides/microcontrollers.md)
- [All attributes](../attributes.md)
