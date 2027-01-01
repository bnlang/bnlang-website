# গণন (enum) {#enum}

`enum` (বাংলা: `গণন`) এমন একটি টাইপ তৈরি করে যা কয়েকটি রূপের একটি, প্রতিটির নিজের ডেটা নিয়ে।

## রূপ {#form}

```
গণন Name {
    Variant(field: Type)
    Other
}
```

## উদাহরণ {#example}

```
গণন Shape {
    Circle(radius: f64)
    Square(side: f64)
}

ফাংশন area(s: &Shape): f64 {
    ফেরত মিল s {
        .Circle(r) => 3.14 * r * r
        .Square(a) => a * a
    }
}

ফাংশন main() {
    ধরি shapes = [Shape.Circle(1.0), Shape.Square(2.0)]
    প্রতি s মধ্যে shapes {
        লাইনলিখুন("{s}: {area(&s)}")
    }
}
```

```
Circle(radius: 1.0): 3.14
Square(side: 2.0): 4.0
```

## লক্ষ করুন {#notes}

- কোনো মান কোন রূপের, তা দেখে [`match`](match.md)।
- টাইপ জানা থাকলে শুধু `.Variant` লিখলেই চলে।

## আরও দেখুন {#see-also}

- [`match`](match.md)
- [`struct`](struct.md)
- [কি-ওয়ার্ড](../keywords.md)
