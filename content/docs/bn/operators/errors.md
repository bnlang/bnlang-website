# ত্রুটি: ? ও or {#errors--and-or}

এমন একটি কল সামলানো যা ব্যর্থ হতে পারে (`T!`) বা `null` দিতে পারে (`T?`)।

## অপারেটরগুলো {#the-operators}

| | |
|---|---|
| `f()?` | মানটি; ব্যর্থ হলে এই ফাংশন থেকে ত্রুটিটি ফেরত দেয় |
| `f() or { value }` | মানটি; ব্যর্থ হলে বা `null` হলে, এর বদলে এই মান |
| `f() or err { ... }` | একই, ত্রুটির নাম `err` |
| `f().or(value)` | ছোট রূপ: মানটি, অথবা `value` |

## উদাহরণ {#example}

```
আমদানি std.fs

ফাংশন firstLine(path: &str): string! {
    ধরি data = fs.ফাইলপড়ুন(path)?
    ফেরত string.থেকে(data.লেখা().lines().first() অথবা { "" })
}

ফাংশন main() {
    ধরি line = firstLine("missing.txt") অথবা err {
        লাইনলিখুন("failed: {err}")
        ফেরত
    }
    লাইনলিখুন(line)
}
```

```
failed: cannot open missing.txt: file not found
```

## লক্ষ করুন {#notes}

- `?` লেখা যায় শুধু এমন ফাংশনে, যা নিজেও ব্যর্থ হতে (বা `null` দিতে) পারে।
- `or` একটি এক্সপ্রেশন শেষ করে: `(f() or { 0 }) + 1`-এ বন্ধনী লাগে।

## আরও দেখুন {#see-also}

- [`or`](../keywords/or.md)
- [`null`](../keywords/null.md)
- [ত্রুটি ও null](../guides/syntax.md#errors-and-null)
- [সব অপারেটর](../operators.md)
