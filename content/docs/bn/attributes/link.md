# @link {#link}

`@link` (বাংলা: `@লিংক`) একটি `extern` ফাংশন কোন C লাইব্রেরি থেকে আসে, তার নাম দেয়।

## রূপ {#form}

```
@লিংক("name")
বাহ্যিক "C" ফাংশন name(...): Type
```

## উদাহরণ {#example}

```
@ওএস("windows")
@লিংক("kernel32")
বাহ্যিক "C" ফাংশন GetCurrentProcessId(): u32

ফাংশন main() {
    ধরি id = অনিরাপদ { GetCurrentProcessId() }
    লাইনলিখুন(id > 0)
}
```

Windows-এ:

```
true
```

## লক্ষ করুন {#notes}

- Windows-এ একটি সিস্টেম DLL (`kernel32`), অন্যথায় প্রোগ্রামের পাশের একটি লাইব্রেরি।
- macOS-এ এটি একটি পূর্ণ পথ হতে পারে: `@link("/usr/lib/libsqlite3.dylib")`।
- প্রতিটি সিস্টেমের লাইব্রেরি `@os` দিয়ে বেছে নিন।

## আরও দেখুন {#see-also}

- [`extern`](../keywords/extern.md)
- [C লাইব্রেরি](../guides/ffi.md)
- [সব অ্যাট্রিবিউট](../attributes.md)
