# string {#string}

এমন লেখা যার মালিক প্রোগ্রাম, আর যা বাড়ানো যায়।

## মেথড {#methods}

| | বাংলা | |
|---|---|---|
| `string.from(text)` | `থেকে` | এই লেখাসহ একটি string |
| `string.new()` | `নতুন` | একটি খালি string |
| `s.push(text)` | `যোগ` | শেষে লেখা যোগ করে |
| `s.pushChar(c)` |  | একটি অক্ষর যোগ করে |
| `s.text()` | `লেখা` | এর লেখা, `&str` হিসেবে |
| `s.len()` | `দৈর্ঘ্য` | বাইটে এর দৈর্ঘ্য |
| `s.isEmpty()` | `খালি` | খালি কি না |
| `s.copy()` | `অনুলিপি` | একই লেখাসহ দ্বিতীয় একটি string |

## উদাহরণ {#example}

```
ফাংশন main() {
    চলক s = string.থেকে("Hello")
    s.যোগ(", Dhaka")
    s.pushChar('!')
    লাইনলিখুন(s)
    লাইনলিখুন("{s.দৈর্ঘ্য()} bytes, empty: {s.খালি()}")
    ধরি shout = s.toUpper()
    লাইনলিখুন(shout)
}
```

```
Hello, Dhaka!
13 bytes, empty: false
HELLO, DHAKA!
```

## লক্ষ করুন {#notes}

- [`&str`](str.md)-এর প্রতিটি মেথড একটি `string`-এও কাজ করে।

## আরও দেখুন {#see-also}

- [`&str`](str.md)
- [সব বিল্ট-ইন](../builtins.md)
