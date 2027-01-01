# একটি মাইক্রোকন্ট্রোলার {#a-microcontroller}

একই ভাষা অপারেটিং সিস্টেম ছাড়া একটি বোর্ডে চলে। এখানে: একটি Raspberry Pi Pico-র LED।

## জ্বলা-নেভা {#blink}

`bnl new blink` দিয়ে একটি প্রোগ্রাম বানান, `rp` প্যাকেজটি (Pico-র চিপ) যোগ করুন, আর লিখুন:

```
// The Raspberry Pi Pico's LED, on and off every half second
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

Pico প্লাগ করার সময় BOOTSEL বোতাম চেপে ধরুন, তারপর:

```
bnl run --target rp2040
```

`bnl run` প্রোগ্রামটি বিল্ড করে বোর্ডে কপি করে, আর LED প্রতি আধা সেকেন্ডে জ্বলে-নেভে।

## অনুশীলনী {#exercises}

1. LED আরও দ্রুত জ্বালান-নেভান, তারপর একটি ধাঁচে: ছোট, ছোট, লম্বা।
2. প্রতিবার জ্বলার সময় `println` দিয়ে একটি লাইন প্রিন্ট করুন (এটি বোর্ডের UART-এ যায়)।

এরপর: আপনার নিজের একটি প্রজেক্ট।
