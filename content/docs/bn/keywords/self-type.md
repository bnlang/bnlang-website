# নিজধরন (Self) {#self}

`Self` (বাংলা: `নিজধরন`) যে টাইপের মেথড, সেই টাইপ।

## রূপ {#form}

```
ফাংশন new(): নিজধরন { ফেরত নিজধরন { ... } }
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

- `struct Counter`-এর ভেতরে `Self` মানে `Counter`।

## আরও দেখুন {#see-also}

- [`self`](self.md)
- [`struct`](struct.md)
- [কি-ওয়ার্ড](../keywords.md)
