# @export {#export}

`@export` (বাংলা: `@রপ্তানি`) এমন একটি ফাংশন বানায় যা C, আর C ডাকতে পারে এমন যেকোনো ভাষা, ডাকতে পারে।

## রূপ {#form}

```
@রপ্তানি("name")
ফাংশন name(...): Type
```

## উদাহরণ {#example}

```
@রপ্তানি("shape_area")
ফাংশন area(width: f64, height: f64): f64 {
    ফেরত width * height
}
```

এটিকে লাইব্রেরি হিসেবে বিল্ড করুন:

```
bnl build --emit dll geo.bnl
```

## লক্ষ করুন {#notes}

- বিল্ড বানায় `geo.dll` (Linux-এ `libgeo.so`, macOS-এ `libgeo.dylib`) আর `geo.h`, যা C-এর জন্য `shape_area` ঘোষণা করে।
- নাম ছাড়া `@export` ফাংশনের নিজের নামই রাখে।
- মাইক্রোকন্ট্রোলারে এটি লাইব্রেরির হুকও দেয়, যেমন `bnl_console_write`।

## আরও দেখুন {#see-also}

- [C লাইব্রেরি](../guides/ffi.md)
- [`@repr`](repr.md)
- [সব অ্যাট্রিবিউট](../attributes.md)
