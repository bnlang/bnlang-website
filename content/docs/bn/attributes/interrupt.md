# @interrupt {#interrupt}

`@interrupt` (বাংলা: `@বাধা`) একটি ফাংশনকে মাইক্রোকন্ট্রোলারের interrupt handler বানায়: হার্ডওয়্যার এটি ডাকে।

## রূপ {#form}

```
@বাধা("Name")
ফাংশন name() { ... }
```

## উদাহরণ {#example}

```
স্থির TICKS: u32 = 0

@বাধা("SysTick")
ফাংশন tick() {
    অনিরাপদ { TICKS += 1 }
}

ফাংশন main() {
    যতক্ষণ সত্য { }
}
```

একটি Cortex-M চিপের জন্য বিল্ড করুন:

```
bnl build --target thumbv6m-none main.bnl
```

## লক্ষ করুন {#notes}

- Cortex-M নাম: `SysTick`, `HardFault`, `PendSV` ..., আর চিপের নিজেরগুলোর জন্য `IRQ0` থেকে `IRQ239`।
- ফাংশনটি চিপের vector table-এ বসানো হয়।

## আরও দেখুন {#see-also}

- [`static`](../keywords/static.md)
- [মাইক্রোকন্ট্রোলার](../guides/microcontrollers.md)
- [সব অ্যাট্রিবিউট](../attributes.md)
