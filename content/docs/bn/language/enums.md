# এনাম {#enums}

একটি এনাম কয়েকটি রূপের একটি; একটি রূপ ডেটা বহন করতে পারে, আর এনামের মেথড থাকতে পারে।

## উদাহরণ {#example}

```
গণন Shape {
    Circle(radius: f64)
    Rect(w: f64, h: f64)
    Empty

    ফাংশন area(নিজ): f64 {
        ফেরত মিল নিজ {
            .Circle(r) => 3.0 * r * r
            .Rect(w, h) => w * h
            .Empty => 0.0
        }
    }
}

গণন Color { Red, Green, Blue }

ফাংশন main() {
    ধরি shapes = [Shape.Circle(2.0), Shape.Rect(2.0, 3.0), Shape.Empty]
    প্রতি s মধ্যে shapes {
        লাইনলিখুন(s.area())
    }
    লাইনলিখুন(Color.Blue যেমন i64)
}
```

```
12.0
6.0
0.0
2
```

## লক্ষ করুন {#notes}

- `match`-কে প্রতিটি রূপ ধরতে হয়।
- যেখানে টাইপ জানা, সেখানে টাইপের নাম ছাড়া `.Rect(1.0, 2.0)` চলে।
- ডেটা ছাড়া একটি রূপ `as i64` তার অবস্থান দেয়।
- প্যাটার্নের ভেতরে প্যাটার্ন থাকতে পারে: `.Pair(.Number(a), .Number(b)) => a + b`।

## আরও দেখুন {#see-also}

- [`enum`](../keywords/enum.md)
- [`match`](../keywords/match.md)
