# মাইক্রোকন্ট্রোলার {#microcontrollers}

Bnlang কীভাবে একটি মাইক্রোকন্ট্রোলারে (microcontroller: অপারেটিং সিস্টেম ছাড়া একটি চিপ) চলে, এর অংশগুলো
কীভাবে একসাথে মেলে, এবং কম্পাইলার না বদলে কীভাবে একটি প্যাকেজ (package) হিসেবে নতুন চিপের সমর্থন যোগ করবেন।
লাইব্রেরি প্রতিটি চিপকে কী দেয়, তা আছে [foundation.md](foundation.md)-এ।

## তিনটি স্তর {#the-three-layers}

```
 your program            main.bnl: gpio.output(25), time.sleepMillis(500), println(...)
      |
 a chip package          rp, stm32f4, esp32c3, avr ...: chips/NAME.chip, registers, drivers
      |
 a processor family      মধ্যে the compiler: thumbv6m-none, riscv32imc-none, avr-none ...
```

- **ফ্যামিলি** (family, কম্পাইলারের ভেতরে) হলো প্রসেসর: এর ইনস্ট্রাকশন, ফাংশন কীভাবে
  ডাকা হয়, শুরুর কোড, ভেক্টর টেবিল, এবং প্রসেসরে না থাকলে সফটওয়্যারে ফ্লোটিং পয়েন্ট ও
  অ্যাটমিক। এমন ফ্যামিলি অল্প কয়েকটি, এবং প্রতিটি শত শত চিপ কভার করে।
- **চিপ** (chip, একটি প্যাকেজে) হলো কোনো ফ্যামিলির ওপর তৈরি একটি মাইক্রোকন্ট্রোলার: এর ফ্ল্যাশ ও
  RAM কোথায়, চিপের দরকারি যেকোনো শুরুর কাজ, এর লোডার কোন ফাইল ফরম্যাট চায়, প্রোগ্রামটি
  বোর্ডে কীভাবে তুলতে হয়, এবং এর পেরিফেরালের ড্রাইভার (পিন, টাইমার, UART ...)।
- **প্রোগ্রাম** প্যাকেজটি ইমপোর্ট করে এবং চিপের নাম বলে: `bnl run --target rp2040`।

নতুন চিপ মানে একটি প্যাকেজ। নতুন ফ্যামিলি (কম্পাইলার চেনে না এমন প্রসেসর) মানে কম্পাইলারে
পরিবর্তন; সেটা কদাচিৎ দরকার হয়।

## ফ্যামিলিগুলো {#the-families}

| টার্গেট | প্রসেসর | চিপ (উদাহরণ) |
|---|---|---|
| `thumbv6m-none` | Cortex-M0, M0+ | RP2040, STM32F0, nRF51, SAMD21 |
| `thumbv7m-none` | Cortex-M3 | STM32F1 (Blue Pill), LPC1768 |
| `thumbv7em-none` | Cortex-M4, M7 | STM32F4 (BlackPill), nRF52, SAMD51, i.MX RT |
| `thumbv8m.main-none` | Cortex-M33 | RP2350, STM32U5, nRF5340 |
| `riscv32imc-none` | ৩২-বিট RISC-V | ESP32-C3, GD32VF103 |
| `riscv32imac-none` | ৩২-বিট RISC-V, অ্যাটমিকসহ | ESP32-C6, ESP32-H2 |
| `riscv32ec-none` | ৩২-বিট RISC-V, ১৬টি রেজিস্টার | CH32V003 |
| `avr-none` | ৮-বিট AVR | ATmega328P (Arduino Uno, Nano), ATmega2560 |

শুধু একটি ফ্যামিলিও কাজ করে: `bnl run --target thumbv7em-none main.bnl` QEMU-তে, একটি
এমুলেটেড বোর্ডে চলে। কম্পাইলারের নিজের পরীক্ষাগুলো এভাবেই চলে (`tests/embedded`)।

প্রতিটি ফ্যামিলি একটি প্রোগ্রামকে যা দেয়:

- `print` / `println`: চিপ প্যাকেজের কনসোলে (নিচের হুকগুলো দেখুন); QEMU-তে
  টার্মিনালে।
- একটি হিপ (`List`, `Map`, `string`, `Box`), ভেরিয়েবল ও স্ট্যাকের মাঝের RAM-এ।
- `f32` / `f64` এবং অ্যাটমিক, প্রসেসরে না থাকলে সফটওয়্যারে (core/mcu.bnl)।
- `static` ভেরিয়েবল, `@interrupt` ফাংশন, `volatileRead` / `volatileWrite`।
- রানটাইম চেক: কোনোটি ব্যর্থ হলে প্রোগ্রাম থেমে যায় (QEMU-তে এক্সিট কোড ১০১)। AVR-এ চেকগুলো
  কোনো বার্তা ছাড়াই থামায় (বার্তাগুলো এর RAM-এ আঁটবে না), এবং কনস্ট্যান্টগুলো RAM-এ থাকে।
- `async` ফাংশন এবং `std.task` (সকেট ছাড়া)।

যা নেই: ফাইল, থ্রেড, নেটওয়ার্ক, অন্য প্রোগ্রাম (`std.fs`, `std.thread`, `std.net`)।

## একটি চিপের জন্য প্রোগ্রাম {#a-program-for-a-chip}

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
আমদানি rp.gpio
আমদানি rp.time

ফাংশন main() {
    চলক led = gpio.output(25)
    প্রতি {
        led.toggle()
        time.sleepMillis(500)
    }
}
```

```
bnl run --release --target rp2040     # blink.uf2 তৈরি করে এবং Pico-তে কপি করে
bnl build --release --target rp2040   # শুধু তৈরি করে
```

`--target rp2040` প্রোগ্রামের প্যাকেজগুলোর মধ্যে `chips/rp2040.chip` খুঁজে নেয়। বোর্ডের জন্য
`--release` ব্যবহার করুন: ডিবাগ বিল্ড কয়েক গুণ বড় ও ধীর।

## একটি চিপ প্যাকেজ {#a-chip-package}

উদাহরণ হিসেবে `rp` প্যাকেজ:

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

`.bnl` ফাইলগুলো সাধারণ Bnlang: একটি প্রোগ্রাম এগুলোকে `rp.gpio`, `rp.time`, ... হিসেবে ইমপোর্ট করে।

### চিপ ফাইল {#the-chip-file}

`chips/NAME.chip` হলো `key = value` লাইন; `#` দিয়ে মন্তব্য শুরু হয়। শুধু `family` আবশ্যক।

```
# Raspberry Pi-এর RP2040 (Pico)
family = thumbv6m-none            # প্রসেসর ফ্যামিলি (ওপরের একটি টার্গেট)
flash = 0x10000000:2048K          # প্রোগ্রাম যেখানে যায়: ADDRESS:SIZE
ram = 0x20000000:264K             # RAM: ADDRESS:SIZE
assembly = rp2040.s               # আরও শুরুর কোড, চিপ ফাইলের পাশে
output = uf2 0xe48bff56           # ফাইল ফরম্যাট
run = drive RPI-RP2               # `bnl run` কীভাবে এটি বোর্ডে তোলে
```

| কি | যা বলে |
|---|---|
| `family` | প্রসেসর ফ্যামিলি: `thumbv6m-none`, `riscv32imc-none`, `avr-none`, ... |
| `cpu` | নির্দিষ্ট প্রসেসরের LLVM নাম, যদি ফ্যামিলিরটা না হয়: `cortex-m0plus`, `atmega328p` |
| `features` | ফ্যামিলির বাইরের ইনস্ট্রাকশন, LLVM-এর নামে: `+f`, `+zba,+zbb`, `+fp-armv8d16sp` |
| `flash` | ফ্ল্যাশের `ADDRESS:SIZE` (সাইজ: বাইটে, অথবা `K` / `M`) |
| `ram` | RAM-এর `ADDRESS:SIZE` |
| `assembly` | চিপ ফাইলের পাশে একটি অ্যাসেম্বলি ফাইল, শুরুর কোডসহ (নিচে দেখুন) |
| `output` | `elf` (ডিফল্ট), `bin` (ফ্ল্যাশের শুরু থেকে এর বাইটগুলো), `uf2 FAMILY-ID`, `esp CHIP-ID` (একটি ESP32 ইমেজ) |
| `vectors` | শুধু RISC-V: `jumps` (ডিফল্ট) অথবা `addresses` (WCH-এর চিপ: mtvec মোড ৩) |
| `run` | `qemu` (ডিফল্ট), `drive NAME` (USB ড্রাইভ NAME-এ কপি), `stm32` (STM32CubeProgrammer অথবা dfu-util), `command PROGRAM ARGS` (`{file}` হলো প্রোগ্রামের ফাইল) |

আরও উদাহরণ:

```
# ESP32-C3: ROM ইমেজটিকে RAM-এ লোড করে
family = riscv32imc-none
flash = 0x40380000:128K
ram = 0x3FCA0000:192K
assembly = esp32c3.s
output = esp 5
run = command esptool --chip esp32c3 write_flash 0x0 {file}
```

```
# ATmega328P (Arduino Uno): Arduino বুটলোডারের মাধ্যমে লেখা হয়
family = avr-none
cpu = atmega328p
flash = 0x00000000:31744
ram = 0x00800100:2K
output = bin
run = command avrdude -p m328p -c arduino -b 115200 -D -U flash:w:{file}:r
```

চিপ ফাইল ছাড়া, দ্রুত চেষ্টা করে দেখতে একই জিনিস কমান্ড লাইনে দেওয়া যায়:
`bnl build --target thumbv7em-none --flash 0x08000000:512K --ram 0x20000000:128K main.bnl`।

### শুরুর কোড (`assembly` ফাইল) {#start-up-code-the-assembly-file}

বেশিরভাগ চিপের কিছুই লাগে না: ফ্যামিলির শুরুর কোড স্ট্যাক ঠিক করে, ভেরিয়েবলগুলো
RAM-এ কপি করে, বাকিটা খালি করে, এবং `main` ডাকে। কিছু চিপের আরও দরকার, অন্য সবকিছু চলার আগে:

- সেকশন: `.head` ফ্ল্যাশে সবার আগে যায় (RP2040-এর বুট স্টেজ, ESP ইমেজের হেডার);
  `.after_vectors` ভেক্টর টেবিলের ঠিক পরে যায়।
- `bnl_chip_start` নামের একটি ফাংশন ভেরিয়েবলগুলো সেট হওয়ার আগে চলে: ROM চালু রেখে যাওয়া
  ওয়াচডগ বন্ধ করা (ESP32-C3), ফ্লোটিং-পয়েন্ট ইউনিট চালু করা, এক্সটার্নাল RAM সেট আপ
  করা।

```
    .text
    .globl bnl_chip_start
bnl_chip_start:
    li a0, 0x60008000          # RTC_CNTL
    ...                        # ওয়াচডগ বন্ধ
    ret
```

`bnl_chip_start` শুধু একটি স্ট্যাক নিয়ে চলে: কোনো ভেরিয়েবল নেই, হিপ নেই। এটি অ্যাসেম্বলিতে লিখুন।

### হুক: একটি প্যাকেজ প্রোগ্রামকে যা দিতে পারে {#hooks-what-a-package-can-give-the-program}

কোনো প্যাকেজ এগুলো এক্সপোর্ট করলে (`@export("name")`) Bnlang-এর লাইব্রেরি এগুলো ডাকে; না করলে
ডিফল্ট কাজটি করে।

| হুক | যার জন্য ডাকা হয় | না থাকলে |
|---|---|---|
| `bnl_console_write(data: *const u8, size: usize)` | `print`, `println`, প্যানিক | আউটপুট ফেলে দেওয়া হয় (QEMU-তে: টার্মিনালে) |
| `bnl_random_fill(buffer: *mut u8, size: usize): u32` | `std.random` (১ ফেরত দিলে: ভরা হয়েছে) | `std.random` প্রোগ্রাম থামিয়ে দেয় |
| `bnl_cores_claim()` / `bnl_cores_release()` | অ্যাটমিক নেই এমন প্রসেসরে অ্যাটমিক, যখন দুটি কোর মেমরি ভাগ করে | এগুলোর চারপাশে ইন্টারাপ্ট বন্ধ রাখা হয় (একটি কোরের জন্য যথেষ্ট) |
| `bnl_chip_start` | শুরুতে, ভেরিয়েবলের আগে (অ্যাসেম্বলি) | কিছু না |

উদাহরণ হিসেবে, `rp` প্যাকেজের কনসোল:

```
স্থির CONSOLE: usize = 0

// UART খোলে এবং print ও println যেখানে লেখে সেটি বানায়।
প্রকাশ্য ফাংশন console(tx: u8, rx: u8, baud: u32): Uart {
    ধরি port = open(tx, rx, baud)
    অনিরাপদ { CONSOLE = port.base }
    ফেরত port
}

@রপ্তানি("bnl_console_write")
ফাংশন consoleWrite(data: *ধ্রুবক u8, size: usize) {
    যদি অনিরাপদ { CONSOLE } == 0 { ফেরত }
    ... // প্রতিটি বাইট লেখে, "\n" কে "\r\n" হিসেবে
}
```

এরপর একটি প্রোগ্রাম একবার `uart.console(0, 1, 115200)` ডাকে, এবং `println` সিরিয়াল পোর্টে যায়।

### রেজিস্টার {#registers}

পেরিফেরাল হলো নির্দিষ্ট ঠিকানার মেমরি। এগুলো `volatileRead` /
`volatileWrite` দিয়ে পড়ুন ও লিখুন, যাতে কম্পাইলার কখনো কোনো অ্যাক্সেস বাদ না দেয় বা মিশিয়ে না ফেলে:

```
আমদানি core.mem { volatileRead, volatileWrite }

ধ্রুবক SIO_BASE: usize = 0xD0000000
ধ্রুবক GPIO_OUT_SET: usize = SIO_BASE + 0x14

প্রকাশ্য ফাংশন write(address: usize, value: u32) {
    অনিরাপদ { volatileWrite(address যেমন *পরিবর্তনশীল u32, value) }
}

প্রকাশ্য ফাংশন read(address: usize): u32 {
    অনিরাপদ { ফেরত volatileRead(address যেমন *ধ্রুবক u32) }
}
```

এগুলো এক ফাইলে (`regs.bnl`) রাখুন, এবং এগুলোর ওপর নিরাপদ ফাংশন তৈরি করুন (`gpio.output(25)`,
`led.toggle()`), যাতে প্রোগ্রামের কখনো `unsafe` দরকার না হয়।

### ইন্টারাপ্ট {#interrupts}

`@interrupt("Name")` চিহ্নিত একটি ফাংশন ভেক্টর টেবিলে বসানো হয়; হার্ডওয়্যার এটিকে ডাকে।

```
স্থির TICKS: u32 = 0

@বাধা("SysTick")
ফাংশন tick() {
    অনিরাপদ { TICKS += 1 }
}
```

- Cortex-M নাম: `NMI`, `HardFault`, `MemManage`, `BusFault`, `UsageFault`, `SVCall`,
  `DebugMonitor`, `PendSV`, `SysTick`, এবং চিপের নিজেরগুলোর জন্য `IRQ0` থেকে `IRQ239`
  (ডেটাশিটের ইন্টারাপ্ট নম্বর)।
- RISC-V: `MachineSoftware`, `MachineTimer`, `MachineExternal` (এন্ট্রি ৩, ৭, ১১), এবং
  ভেক্টর টেবিলের N নম্বর এন্ট্রির জন্য `IRQN` (চিপের ইন্টারাপ্ট নম্বর: ESP32-C3-এর CPU
  ইন্টারাপ্ট ১ হলো `IRQ1`)।
- AVR: ডেটাশিটের ভেক্টর ক্রমে `IRQ1`... (ATmega328P: `IRQ1` হলো INT0, `IRQ13` টাইমার ১
  ওভারফ্লো, `IRQ18` USART রিসিভ)।

ফাংশন ছাড়া কোনো ইন্টারাপ্ট এলে প্রোগ্রাম থেমে যায় (QEMU-তে এক্সিট কোড ১৩৪)। `core.cortexm`
ও `core.riscv` ইন্টারাপ্ট চালু ও বন্ধ করে, একটির জন্য অপেক্ষা করে, এবং টাইমার চালু করে:
`cortexm.enableIrq(n)`, `cortexm.waitForInterrupt()`, `riscv.enableMachineInterrupt(n)`,
`riscv.cycles()`।

কোনো ইন্টারাপ্ট যে `static` বদলায় সেটি `volatileRead` দিয়ে পড়া হয়, যাতে তার জন্য অপেক্ষারত লুপ
পরিবর্তনটি দেখতে পায়:

```
যতক্ষণ অনিরাপদ { volatileRead(&TICKS যেমন *ধ্রুবক u32) } < 5 { cortexm.waitForInterrupt() }
```

### এক প্যাকেজ, কয়েকটি চিপ {#one-package-several-chips}

একটি প্যাকেজ একটি পুরো চিপ পরিবারকে সেবা দিতে পারে: প্রতিটির জন্য একটি চিপ ফাইল, এবং যা আলাদা তার ওপর
`@chip("name")`:

```
@চিপ("rp2040") ধ্রুবক SPINLOCK31: usize = 0xD000017C
@চিপ("rp2350") ধ্রুবক SPINLOCK31: usize = 0xD000017C

@চিপ("rp2040")
@রপ্তানি("bnl_cores_claim")
ফাংশন claimSpinlock() { ... }
```

`@chip("!rp2040")` অন্য সব চিপের জন্য। `@arch("arm")`, `@arch("riscv32")`,
`@arch("avr")` এবং `@os("none")` ফ্যামিলি অনুযায়ী বেছে নেয়।

বোর্ড (LED কোন পিনে, কোন ক্রিস্টাল) একই প্যাকেজে থাকতে পারে, অথবা চিপের প্যাকেজের ওপর নির্ভরশীল একটি
বোর্ড প্যাকেজে (`rp`-এর ওপর `pico`)।

## একটি চিপ যোগ করা: ধাপে ধাপে {#adding-a-chip-step-by-step}

1. **ফ্যামিলি খুঁজুন।** ডেটাশিট প্রসেসর কোরের নাম বলে: Cortex-M4F হলো
   `thumbv7em-none`, RV32IMC হলো `riscv32imc-none`, ইত্যাদি। ফ্লোটিং-পয়েন্ট
   ইনস্ট্রাকশন থাকলে সেগুলো `features` দিয়ে যোগ করুন।
2. **চিপ ফাইল লিখুন** (`chips/NAME.chip`): ডেটাশিটের মেমরি ম্যাপ থেকে `family`, `flash` ও `ram`।
   চেষ্টা করে দেখুন: `bnl build --release --target NAME` অবশ্যই একটি ফাইল দেবে।
3. **বোর্ডে তুলুন।** `output` (চিপের বুট ROM বা লোডার যা পড়ে) এবং
   `run` (যে টুল এটি লেখে) বেছে নিন। `regs.bnl` আর দুটি রেজিস্টার লেখা দিয়ে একটি LED জ্বালান-নেভান:
   প্রাণের প্রথম লক্ষণ।
4. **শুরুর কাজ, দরকার হলে।** কয়েক সেকেন্ড পরে চিপ রিসেট হলে, একটি ওয়াচডগ চালু আছে: সেটি
   `bnl_chip_start`-এ বন্ধ করুন, অথবা প্রোগ্রাম থেকে সেটিকে ফিড করুন। বুট হেডার দরকার হলে সেটি
   `.head`-এ রাখুন।
5. **ক্লক।** রিসেটের পর বেশিরভাগ চিপ একটি ধীর অভ্যন্তরীণ ক্লকে চলে। একটি `clocks.bnl`
   আসল গতি (PLL) ঠিক করে; টাইমার ও UART এর ওপর নির্ভর করে।
6. **কনসোল।** `bnl_console_write` সহ একটি UART ড্রাইভার: তখন থেকে `println` ও প্যানিক
   বার্তা একটি সিরিয়াল টার্মিনালে দেখা যায়, যা পরের সবকিছু অনেক সহজ করে দেয়।
7. **ড্রাইভার**: পিন, টাইমার, তারপর চিপটি যে কাজের জন্য (SPI, I2C, ADC, USB, রেডিও)।
8. **একটি উদাহরণ** `examples/`-এ, নিজস্ব `bnl.toml` সহ (`rp = { path = "../.." }`), এবং একটি
   README যেখানে লেখা থাকে আসল বোর্ডে কী কী পরীক্ষা করা হয়েছে।

প্রতিটি ঠিকানা ও বিটের উৎস হলো ডেটাশিট ও রেফারেন্স ম্যানুয়াল। নির্মাতার SVD
ফাইলে সব রেজিস্টার মেশিনে পড়ার উপযোগী আকারে তালিকাভুক্ত থাকে।

## একটি ফ্যামিলি যোগ করা {#adding-a-family}

কম্পাইলার এখনো চেনে না এমন একটি প্রসেসর (একটি MSP430, একটি Xtensa) মানে কম্পাইলারে পরিবর্তন:
দেখুন [compiler/targets.md](../compiler/targets.md)।

## পরীক্ষা {#testing}

- বোর্ড ছাড়া: `bnl run --target thumbv7em-none main.bnl` (QEMU)। কম্পাইলারের পরীক্ষাগুলো:
  `bnl run tools/test.bnl -- --target riscv32imac-none`।
- বোর্ডে: `bnl run --release --target NAME`। একটি ব্লিঙ্ক দিয়ে শুরু করুন, তারপর কনসোল।
- একটি `check` উদাহরণ যা ক্লক, টাইমার, ফ্লোট ও অ্যাটমিক পরীক্ষা করে এবং উত্তরটি ব্লিঙ্ক করে জানায়
  (ধীরে: ঠিক; দ্রুত: ভুল), নতুন চিপ কাজ করছে কিনা দেখার একটি দ্রুত উপায় (`rp`-এ একটি আছে)।
