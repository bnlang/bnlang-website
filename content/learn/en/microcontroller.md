# A microcontroller

The same language runs on a board with no operating system. Here: the LED of a Raspberry Pi Pico.

## Blink

Make a program with `bnl new blink`, add the `rp` package (the Pico's chip), and write:

```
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

Hold the BOOTSEL button while plugging the Pico in, then:

```
bnl run --target rp2040
```

`bnl run` builds the program and copies it to the board, and the LED blinks every half second.

## Exercises

1. Make the LED blink faster, then in a pattern: short, short, long.
2. Print a line on each blink, with `println` (it goes to the board's UART).

Next: a project of your own.
