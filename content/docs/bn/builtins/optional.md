# T? {#t}

একটি `T`, অথবা `null`: এমন মানের জন্য যা না-ও থাকতে পারে।

## মেথড {#methods}

| | |
|---|---|
| `return null` | কোনো মান নেই |
| `if let x = value { ... }` | শুধু যখন একটি মান থাকে |
| `value or { other }` | মানটি, অথবা `other` |
| `value?` | `T?` দেওয়া ফাংশনে: `null` উপরে যায় |
| `value == null` | কোনো মান নেই কি না |

## উদাহরণ {#example}

```
ফাংশন firstEven(items: &[]int): int? {
    প্রতি n মধ্যে items {
        যদি n % 2 == 0 { ফেরত n }
    }
    ফেরত নাল
}

ফাংশন main() {
    যদি ধরি n = firstEven(&[3, 7, 8, 5]) {
        লাইনলিখুন("found {n}")
    }
    ধরি none = firstEven(&[1, 3])
    লাইনলিখুন(none)
    লাইনলিখুন(none অথবা { -1 })
}
```

```
found 8
null
-1
```

## লক্ষ করুন {#notes}

- সাধারণ একটি `T` কখনো `null` হয় না, তাই না-থাকা মান ভুলে যাওয়া যায় না।

## আরও দেখুন {#see-also}

- [`T!`](result.md)
- [`null`](../keywords/null.md)
- [সব বিল্ট-ইন](../builtins.md)
