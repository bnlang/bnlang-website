# Microcontrollers

How Bnlang runs on a microcontroller (a chip with no operating system), how its parts fit
together, and how to add support for a new chip as a package, without changing the compiler.
What the library gives every chip is in [foundation.md](foundation.md).

## The three layers

```
 your program            main.bnl: gpio.output(25), time.sleepMillis(500), println(...)
      |
 a chip package          rp, stm32f4, esp32c3, avr ...: chips/NAME.chip, registers, drivers
      |
 a processor family      in the compiler: thumbv6m-none, riscv32imc-none, avr-none ...
```

- **The family** (in the compiler) is the processor: its instructions, how functions are
  called, the start-up code, the vector table, floating point and atomics in software where
  the processor has none. Few of these exist, and each covers hundreds of chips.
- **The chip** (in a package) is one microcontroller built on a family: where its flash and
  RAM are, any start-up the chip needs, the file format its loader wants, how to put the
  program on the board, and drivers for its peripherals (pins, timers, UART ...).
- **The program** imports the package and names the chip: `bnl run --target rp2040`.

A new chip is a package. A new family (a processor the compiler does not know) is a change to
the compiler; that is rare.

## The families

| Target | Processor | Chips (examples) |
|---|---|---|
| `thumbv6m-none` | Cortex-M0, M0+ | RP2040, STM32F0, nRF51, SAMD21 |
| `thumbv7m-none` | Cortex-M3 | STM32F1 (Blue Pill), LPC1768 |
| `thumbv7em-none` | Cortex-M4, M7 | STM32F4 (BlackPill), nRF52, SAMD51, i.MX RT |
| `thumbv8m.main-none` | Cortex-M33 | RP2350, STM32U5, nRF5340 |
| `riscv32imc-none` | 32-bit RISC-V | ESP32-C3, GD32VF103 |
| `riscv32imac-none` | 32-bit RISC-V, with atomics | ESP32-C6, ESP32-H2 |
| `riscv32ec-none` | 32-bit RISC-V, 16 registers | CH32V003 |
| `avr-none` | 8-bit AVR | ATmega328P (Arduino Uno, Nano), ATmega2560 |

A family alone also works: `bnl run --target thumbv7em-none main.bnl` runs in QEMU, on an
emulated board. That is how the compiler's own tests run (`tests/embedded`).

What every family gives a program:

- `print` / `println`: to the chip package's console (see the hooks below); in QEMU, to the
  terminal.
- A heap (`List`, `Map`, `string`, `Box`) in the RAM between the variables and the stack.
- `f32` / `f64` and atomics, in software where the processor lacks them (core/mcu.bnl).
- `static` variables, `@interrupt` functions, `volatileRead` / `volatileWrite`.
- Runtime checks: a failed one stops the program (exit code 101 in QEMU). On AVR, checks stop
  it without a message (the messages would not fit in its RAM), and constants live in RAM.
- `async` functions and `std.task` (no sockets).

Not there: files, threads, the network, other programs (`std.fs`, `std.thread`, `std.net`).

## A program for a chip

```
my-blink/
  bnl.toml
  main.bnl
```

```toml
[package]
name = "my-blink"
version = "0.1.0"

[dependencies]
rp = { git = "https://github.com/bnlang/rp" }
```

```
import rp.gpio
import rp.time

function main() {
    var led = gpio.output(25)
    for {
        led.toggle()
        time.sleepMillis(500)
    }
}
```

```
bnl run --release --target rp2040     # builds blink.uf2 and copies it onto the Pico
bnl build --release --target rp2040   # only builds it
```

`--target rp2040` finds `chips/rp2040.chip` in the program's packages. Use `--release` for a
board: debug builds are several times bigger and slower.

## A chip package

The `rp` package, as an example:

```
rp/
  bnl.toml            [package] name = "rp"
  chips/
    rp2040.chip       the chip file
    rp2040.s          more start-up code (optional)
    rp2350.chip
    rp2350.s
  regs.bnl            register addresses, read/write
  clocks.bnl          the clock setup
  gpio.bnl            pins
  time.bnl            the timer, sleeping
  uart.bnl            serial, and the console for println
  examples/blink/     a program that uses the package (its own bnl.toml)
```

The `.bnl` files are ordinary Bnlang: a program imports them as `rp.gpio`, `rp.time`, ...

### The chip file

`chips/NAME.chip` is `key = value` lines; `#` starts a comment. Only `family` is required.

```
# Raspberry Pi's RP2040 (the Pico)
family = thumbv6m-none            # the processor family (a target above)
flash = 0x10000000:2048K          # where the program goes: ADDRESS:SIZE
ram = 0x20000000:264K             # the RAM: ADDRESS:SIZE
assembly = rp2040.s               # more start-up code, next to the chip file
output = uf2 0xe48bff56           # the file format
run = drive RPI-RP2               # how `bnl run` puts it on the board
```

| Key | What it says |
|---|---|
| `family` | The processor family: `thumbv6m-none`, `riscv32imc-none`, `avr-none`, ... |
| `cpu` | LLVM's name of the exact processor, if not the family's: `cortex-m0plus`, `atmega328p` |
| `features` | Instructions beyond the family's, LLVM's names: `+f`, `+zba,+zbb`, `+fp-armv8d16sp` |
| `flash` | `ADDRESS:SIZE` of the flash (sizes: bytes, or `K` / `M`) |
| `ram` | `ADDRESS:SIZE` of the RAM |
| `assembly` | An assembly file next to the chip file, with start-up code (see below) |
| `output` | `elf` (default), `bin` (the flash's bytes from its start), `uf2 FAMILY-ID`, `esp CHIP-ID` (an ESP32 image) |
| `vectors` | RISC-V only: `jumps` (default) or `addresses` (WCH's chips: mtvec mode 3) |
| `run` | `qemu` (default), `drive NAME` (copy to the USB drive NAME), `stm32` (STM32CubeProgrammer or dfu-util), `command PROGRAM ARGS` (`{file}` is the program's file) |

More examples:

```
# ESP32-C3: the ROM loads the image into RAM
family = riscv32imc-none
flash = 0x40380000:128K
ram = 0x3FCA0000:192K
assembly = esp32c3.s
output = esp 5
run = command esptool --chip esp32c3 write_flash 0x0 {file}
```

```
# ATmega328P (Arduino Uno): written through the Arduino bootloader
family = avr-none
cpu = atmega328p
flash = 0x00000000:31744
ram = 0x00800100:2K
output = bin
run = command avrdude -p m328p -c arduino -b 115200 -D -U flash:w:{file}:r
```

Without a chip file, the same can be given on the command line for a quick try:
`bnl build --target thumbv7em-none --flash 0x08000000:512K --ram 0x20000000:128K main.bnl`.

### Start-up code (the `assembly` file)

Most chips need nothing: the family's start code sets the stack, copies the variables into
RAM, clears the rest, and calls `main`. Some need more, before anything else runs:

- Sections: `.head` goes first in flash (the RP2040's boot stage, an ESP image's header);
  `.after_vectors` goes right after the vector table.
- A function named `bnl_chip_start` runs before the variables are set up: turning off
  watchdogs the ROM left running (ESP32-C3), turning on the floating-point unit, setting up
  external RAM.

```
    .text
    .globl bnl_chip_start
bnl_chip_start:
    li a0, 0x60008000          # RTC_CNTL
    ...                        # watchdogs off
    ret
```

`bnl_chip_start` runs with only a stack: no variables, no heap. Write it in assembly.

### Hooks: what a package can give the program

Bnlang's library calls these when a package exports them (`@export("name")`); without one it
does the default.

| Hook | Called for | Without it |
|---|---|---|
| `bnl_console_write(data: *const u8, size: usize)` | `print`, `println`, panics | Output is dropped (in QEMU: the terminal) |
| `bnl_random_fill(buffer: *mut u8, size: usize): u32` | `std.random` (return 1: filled) | `std.random` stops the program |
| `bnl_cores_claim()` / `bnl_cores_release()` | Atomics on a processor without them, when two cores share memory | Interrupts are switched off around them (enough for one core) |
| `bnl_chip_start` | Start-up, before the variables (assembly) | Nothing |

The console from the `rp` package, for example:

```
static CONSOLE: usize = 0

// Opens the UART and makes it where print and println write.
public function console(tx: u8, rx: u8, baud: u32): Uart {
    let port = open(tx, rx, baud)
    unsafe { CONSOLE = port.base }
    return port
}

@export("bnl_console_write")
function consoleWrite(data: *const u8, size: usize) {
    if unsafe { CONSOLE } == 0 { return }
    ... // write each byte, "\n" as "\r\n"
}
```

A program then calls `uart.console(0, 1, 115200)` once, and `println` goes to the serial port.

### Registers

Peripherals are memory at fixed addresses. Read and write them with `volatileRead` /
`volatileWrite`, so that the compiler never skips or merges an access:

```
import core.mem { volatileRead, volatileWrite }

const SIO_BASE: usize = 0xD0000000
const GPIO_OUT_SET: usize = SIO_BASE + 0x14

public function write(address: usize, value: u32) {
    unsafe { volatileWrite(address as *mut u32, value) }
}

public function read(address: usize): u32 {
    unsafe { return volatileRead(address as *const u32) }
}
```

Keep these in one file (`regs.bnl`), and build safe functions on them (`gpio.output(25)`,
`led.toggle()`), so that programs never need `unsafe`.

### Interrupts

A function marked `@interrupt("Name")` is put in the vector table; the hardware calls it.

```
static TICKS: u32 = 0

@interrupt("SysTick")
function tick() {
    unsafe { TICKS += 1 }
}
```

- Cortex-M names: `NMI`, `HardFault`, `MemManage`, `BusFault`, `UsageFault`, `SVCall`,
  `DebugMonitor`, `PendSV`, `SysTick`, and `IRQ0` to `IRQ239` for the chip's own
  (the datasheet's interrupt numbers).
- RISC-V: `MachineSoftware`, `MachineTimer`, `MachineExternal` (entries 3, 7, 11), and
  `IRQN` for entry N of the vector table (the chip's interrupt numbers: ESP32-C3 CPU
  interrupt 1 is `IRQ1`).
- AVR: `IRQ1`... in the datasheet's vector order (ATmega328P: `IRQ1` is INT0, `IRQ13` timer 1
  overflow, `IRQ18` USART receive).

An interrupt without a function stops the program (exit code 134 in QEMU). `core.cortexm`
and `core.riscv` switch interrupts on and off, wait for one, and start timers:
`cortexm.enableIrq(n)`, `cortexm.waitForInterrupt()`, `riscv.enableMachineInterrupt(n)`,
`riscv.cycles()`.

A `static` an interrupt changes is read with `volatileRead`, so the loop waiting for it sees
the change:

```
while unsafe { volatileRead(&TICKS as *const u32) } < 5 { cortexm.waitForInterrupt() }
```

### One package, several chips

A package can serve a whole chip family: one chip file each, and `@chip("name")` on what
differs:

```
@chip("rp2040") const SPINLOCK31: usize = 0xD000017C
@chip("rp2350") const SPINLOCK31: usize = 0xD000017C

@chip("rp2040")
@export("bnl_cores_claim")
function claimSpinlock() { ... }
```

`@chip("!rp2040")` is for every other chip. `@arch("arm")`, `@arch("riscv32")`,
`@arch("avr")` and `@os("none")` pick by family.

Boards (which pin the LED is on, which crystal) can go in the same package, or in a board
package that depends on the chip's (`pico` on `rp`).

## Adding a chip: step by step

1. **Find the family.** The datasheet names the processor core: Cortex-M4F is
   `thumbv7em-none`, RV32IMC is `riscv32imc-none`, and so on. With floating-point
   instructions, add them with `features`.
2. **Write the chip file** (`chips/NAME.chip`): `family`, `flash` and `ram` from the
   datasheet's memory map. Try it: `bnl build --release --target NAME` must give a file.
3. **Get it onto the board.** Pick `output` (what the chip's boot ROM or loader reads) and
   `run` (the tool that writes it). Blink an LED with `regs.bnl` and two register writes:
   the first sign of life.
4. **Start-up, if needed.** If the chip resets after a few seconds, a watchdog is on: turn it
   off in `bnl_chip_start`, or feed it from the program. If it needs a boot header, put it in
   `.head`.
5. **The clock.** Out of reset most chips run on a slow internal clock. A `clocks.bnl` sets
   the real speed (PLL); timers and the UART depend on it.
6. **The console.** A UART driver with `bnl_console_write`: from then on, `println` and panic
   messages show on a serial terminal, which makes everything after much easier.
7. **Drivers**: pins, timers, then what the chip is for (SPI, I2C, ADC, USB, radio).
8. **An example** in `examples/` with its own `bnl.toml` (`rp = { path = "../.." }`), and a
   README listing what was tested on a real board.

Datasheets and reference manuals are the source for every address and bit. The vendor's SVD
file lists all registers in a machine-readable form.

## Adding a family

A processor the compiler does not know yet (an MSP430, an Xtensa) is a change to the
compiler: see [compiler/targets.md](../compiler/targets.md).

## Testing

- Without a board: `bnl run --target thumbv7em-none main.bnl` (QEMU). The compiler's tests:
  `bnl run tools/test.bnl -- --target riscv32imac-none`.
- On a board: `bnl run --release --target NAME`. Start with a blink, then the console.
- A `check` example that tests clocks, the timer, floats and atomics and blinks the answer
  (slow: right; fast: wrong) is a quick way to see that a new chip works (`rp` has one).
