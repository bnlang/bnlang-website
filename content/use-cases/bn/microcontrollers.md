# এমবেডেড ও IoT {#embedded-and-iot}

একই ভাষায় বোর্ডের জন্য ফার্মওয়্যার লিখুন, নিচে কোনো অপারেটিং সিস্টেম ছাড়াই।

## যা পাবেন {#what-you-get}

- Raspberry Pi Pico ও Pico 2, STM32 (BlackPill, Blue Pill), ESP32-C3, CH32V003 এবং Arduino Uno ও
  Nano-র মতো বোর্ড।
- `bnl run` প্রোগ্রামটি বিল্ড করে বোর্ডে তুলে দেয়।
- ইন্টারাপ্ট, ফ্লোটিং পয়েন্ট ও অ্যাটমিক কাজ করে, `List`, `Map` ও `string`-ও।
- কম্পাইলার আটটি প্রসেসর পরিবার চেনে (Cortex-M0 থেকে M33, ৩২-বিট RISC-V, ৮-বিট AVR); প্রতিটি চিপ
  এগুলোর একটির ওপর একটি প্যাকেজ, তাই নতুন চিপের জন্য নতুন কম্পাইলার লাগে না।

## চালিয়ে দেখুন {#try-it}

```bnl
// Raspberry Pi Pico-র LED, প্রতি আধা সেকেন্ডে জ্বলে আর নেভে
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

```bash
bnl run --target rp2040
```

## আরও পড়ুন {#read-more}

- [মাইক্রোকন্ট্রোলার](/docs/guides/microcontrollers/): কীভাবে কাজ করে, আর নতুন চিপ যোগ করা।
