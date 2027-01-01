# অথবা (or) {#or}

`or` (বাংলা: `অথবা`) একটি ত্রুটি বা `null` যেখানে ঘটে, সেখানেই সামলায়।

## রূপ {#form}

```
ধরি value = f() অথবা err {
    ...
}
ধরি value = f() অথবা { ... }
```

## উদাহরণ {#example}

```
আমদানি std.fs

ফাংশন main() {
    ধরি n = "42".parseInt() অথবা { ফেরত }   // a `T?`: `or { ... }`
    ধরি m = "x".parseInt().or(0)            // a value in its place
    লাইনলিখুন(n + m)
    ধরি data = fs.ফাইলপড়ুন("missing.txt") অথবা err {   // a `T!`: the error is `err`
        লাইনলিখুন("cannot read: {err}")
        ফেরত
    }
    লাইনলিখুন(data.দৈর্ঘ্য())
}
```

```
42
cannot read: cannot open missing.txt: file not found
```

## লক্ষ করুন {#notes}

- ব্লকটি ফলের জায়গায় একটি মান দেয়, অথবা বেরিয়ে যায় (`return`, `break`)।
- `f().or(value)` একটি ছোট রূপ: ব্যর্থ হলে সেই মান।
- `f()?` এর বদলে ত্রুটিটি যে ডেকেছে তার কাছে পাঠায়।

## আরও দেখুন {#see-also}

- [`null`](null.md)
- [ত্রুটি ও null](../guides/syntax.md#errors-and-null)
- [কি-ওয়ার্ড](../keywords.md)
