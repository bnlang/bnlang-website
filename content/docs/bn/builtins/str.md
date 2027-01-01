# &str {#str}

প্রোগ্রাম যে লেখা পড়ে: `"Dhaka"`-এর মতো একটি লিটারাল, অথবা অন্য লেখার অংশ।

## মেথড {#methods}

| | |
|---|---|
| `s.trim()` | দুই প্রান্তের ফাঁকা ছাড়া |
| `s.split(",")`, `s.lines()`, `s.words()` | অংশগুলো |
| `s.contains(part)` | লেখায় এটি আছে কি না |
| `s.find(part)` | এর বাইট অবস্থান, অথবা `null` |
| `s.replace(from, to)` | একটি নতুন `string` |
| `s.toUpper()`, `s.toLower()` | বড় হাতের, ছোট হাতের অক্ষরে |
| `s.parseInt()`, `s.parseFloat()` | সংখ্যাটি, অথবা `null` |
| `s.charCount()` | কয়টি অক্ষর |

## উদাহরণ {#example}

```
ফাংশন main() {
    ধরি line = " rice, lentils , fish "
    প্রতি item মধ্যে line.split(",") {
        লাইনলিখুন("[{item.trim()}]")
    }
    লাইনলিখুন(line.contains("fish"))
    লাইনলিখুন("42".parseInt().or(0) + 1)
    লাইনলিখুন("বাংলা".charCount())
}
```

```
[rice]
[lentils]
[fish]
true
43
5
```

## লক্ষ করুন {#notes}

- `len()` বাইট গোনে; `charCount()` অক্ষর গোনে: `"বাংলা"`-এ ৫টি অক্ষর।
- যেখানে `&str` চাওয়া হয়, সেখানে `&string` দেওয়া যায়।

## আরও দেখুন {#see-also}

- [`string`](string.md)
- [সব বিল্ট-ইন](../builtins.md)
