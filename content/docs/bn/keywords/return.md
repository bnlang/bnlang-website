# ফেরত (return) {#return}

`return` (বাংলা: `ফেরত`) একটি ফাংশন শেষ করে, আর তার ফল দেয়।

## রূপ {#form}

```
return value
return
```

## উদাহরণ {#example}

```
ফাংশন square(x: int): int {
    ফেরত x * x
}

ফাংশন main() {
    লাইনলিখুন(square(7))
}
```

```
49
```

## লক্ষ করুন {#notes}

- ফলের টাইপ ছাড়া একটি ফাংশন শেষ লাইনে, অথবা শুধু `return`-এ শেষ হয়।
- `return error(...)` ব্যর্থ হয় ([`or`](or.md))।

## আরও দেখুন {#see-also}

- [`function`](function.md)
- [কি-ওয়ার্ড](../keywords.md)
