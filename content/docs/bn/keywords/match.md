# মিল (match) {#match}

`match` (বাংলা: `মিল`) একটি মানের গড়ন দেখে কোড বেছে নেয়।

## রূপ {#form}

```
মিল value {
    pattern => result
    _ => other
}
```

## উদাহরণ {#example}

```
ফাংশন name(n: int): &str {
    ফেরত মিল n {
        0 => "zero"
        1 | 2 | 3 => "small"
        x যদি x < 0 => "negative"
        _ => "large"
    }
}

ফাংশন main() {
    লাইনলিখুন(name(2))
    লাইনলিখুন(name(-5))
    লাইনলিখুন(name(40))
}
```

```
small
negative
large
```

## লক্ষ করুন {#notes}

- সম্ভাব্য প্রতিটি মান ধরতে হয়; `_` বাকিগুলো ধরে।
- `|` প্যাটার্ন জোড়ে; প্যাটার্নের পরে `if` একটি শর্ত যোগ করে।
- `match` একটি মান দেয়।

## আরও দেখুন {#see-also}

- [`enum`](enum.md)
- [`if`](if.md)
- [কি-ওয়ার্ড](../keywords.md)
