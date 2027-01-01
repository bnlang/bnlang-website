# bnl check {#bnl-check}

`bnl check` প্রোগ্রাম না বানিয়ে ত্রুটি খোঁজে: বিল্ডের চেয়ে দ্রুত।

## রূপ {#form}

```
bnl check [file]
```

## উদাহরণ {#example}

```
ফাংশন main() {
    ধরি n: i32 = "five"
}
```

```
bnl check bad.bnl
```

```
error: mismatched types: expected `i32`, found `&str`
 --> bad.bnl:2:18
  |
2 |     let n: i32 = "five"
  |                  ^^^^^^ this is `&str`

bnl: 1 error
```

## লক্ষ করুন {#notes}

- `--message-format=json` প্রতিটি বার্তার জন্য JSON-এর এক লাইন প্রিন্ট করে, এডিটরের জন্য।
- `--stdin-file F` ফাইল `F`-এর লেখা standard input থেকে পড়ে (এডিটরের সেভ না করা লেখা)।

## আরও দেখুন {#see-also}

- [`bnl build`](build.md)
- [bnl কমান্ড](../tools.md)
