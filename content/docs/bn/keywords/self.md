# নিজ (self) {#self}

`self` (বাংলা: `নিজ`) যে মানের ওপর একটি মেথড ডাকা হয়, সেটি।

## রূপ {#form}

```
ফাংশন read(নিজ) { ... }
ফাংশন change(পরিবর্তনশীল নিজ) { ... }
ফাংশন take(সরান নিজ) { ... }
```

## উদাহরণ {#example}

```
গঠন Counter {
    count: int

    ফাংশন new(): নিজধরন {
        ফেরত নিজধরন { count: 0 }
    }

    ফাংশন add(পরিবর্তনশীল নিজ) {
        নিজ.count += 1
    }
}

ফাংশন main() {
    চলক c = Counter.new()
    c.add()
    c.add()
    লাইনলিখুন(c.count)
}
```

```
2
```

## লক্ষ করুন {#notes}

- `self` মানটি পড়ে, `mut self` বদলায়, `move self` নিয়ে নেয়।
- `self` ছাড়া একটি মেথড টাইপের ওপর ডাকা হয়: `Counter.new()`।

## আরও দেখুন {#see-also}

- [`Self`](self-type.md)
- [`struct`](struct.md)
- [কি-ওয়ার্ড](../keywords.md)
