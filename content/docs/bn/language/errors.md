# ত্রুটি ও নাল {#errors-and-null}

ত্রুটি ও না-থাকা মান সাধারণ ফল: `T!` একটি মান অথবা একটি ত্রুটি, `T?` একটি মান অথবা `null`।

## উদাহরণ {#example}

```
ফাংশন findAge(name: &str): int? {
    যদি name == "Mina" { ফেরত 12 }
    ফেরত নাল
}

ফাংশন parseDigit(c: char): int! {
    যদি c < '0' || c > '9' { ফেরত ব্যর্থ("not a digit: {c}") }
    ফেরত (c যেমন u8 - '0' যেমন u8) যেমন int
}

ফাংশন total(): int! {
    ধরি a = parseDigit('7')?
    ধরি b = parseDigit('x').or(0)
    ফেরত a + b
}

ফাংশন main() {
    যদি ধরি age = findAge("Mina") {
        লাইনলিখুন("Mina is {age}")
    }
    লাইনলিখুন(findAge("Raju") অথবা { -1 })
    লাইনলিখুন(total() অথবা { 0 })
    ধরি d = parseDigit('?') অথবা err {
        লাইনলিখুন("skipped: {err.বার্তা}")
        0
    }
    লাইনলিখুন(d)
}
```

```
Mina is 12
-1
7
skipped: not a digit: ?
0
```

## লক্ষ করুন {#notes}

- `?` একটি ত্রুটি (বা `null`) ডাকা ফাংশনের কাছে পাঠায়।
- `or { }` ও `or err { }` যেখানে ঘটে সেখানেই সামলায়; `.or(value)` এর জায়গায় একটি মান দেয়।
- ত্রুটি exception নয়: ত্রুটি না থাকলে কিছুই ধীর হয় না।
- `T?!` ব্যর্থ হতে পারে, আবার কিছু না-ও পেতে পারে।

## আরও দেখুন {#see-also}

- [`T!`](../builtins/result.md)
- [`T?`](../builtins/optional.md)
- [ত্রুটি: ? ও or](../operators/errors.md)
