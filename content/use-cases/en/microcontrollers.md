# Embedded and IoT

Write firmware for a board in the same language, with no operating system underneath.

## What you get

- Boards such as the Raspberry Pi Pico and Pico 2, STM32 (BlackPill, Blue Pill), ESP32-C3,
  CH32V003 and the Arduino Uno and Nano.
- `bnl run` builds the program and puts it on the board.
- Interrupts, floating point and atomics work, and so do `List`, `Map` and `string`.
- The compiler knows eight processor families (Cortex-M0 to M33, 32-bit RISC-V, 8-bit AVR);
  a chip is a package on top of one, so a new chip does not need a new compiler.

## Try it

```bnl
// The Raspberry Pi Pico's LED, on and off every half second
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

```bash
bnl run --target rp2040
```

## Read more

- [Microcontrollers](/docs/guides/microcontrollers/): how it works, and adding a chip.
