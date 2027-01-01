# core.text {#coretext}

লেখা: খোঁজা, ভাগ করা, ছাঁটা ও সংখ্যা পড়া।

## উদাহরণ {#example}

```
আমদানি core.text

ফাংশন main() {
    ধরি line = "name = Mina"
    যদি ধরি at = text.খুঁজুন(line, "=") {
        লাইনলিখুন(text.ছাঁটাই(&line[at + 1..line.len()]))
    }
    লাইনলিখুন(text.শুরুতে(line, "name"))
}
```

```
Mina
true
```

## লক্ষ করুন {#notes}

- অবস্থানগুলো বাইট অবস্থান (UTF-8); ফলগুলো দেওয়া লেখারই অংশ।
- এর বেশিরভাগ লেখার মেথড হিসেবেও আছে: `line.trim()`, `line.split(",")`।

## আরও দেখুন {#see-also}

- [`&str`](../builtins/str.md)
- [সব মডিউল](../library.md)
