# স্ট্রাক্ট {#structs}

একটি স্ট্রাক্ট নামসহ ফিল্ডগুলো একসঙ্গে রাখে, আর তার ভেতরে মেথড লেখা হয়।

## উদাহরণ {#example}

```
গঠন Point {
    x: int
    y: int

    ফাংশন new(x: int, y: int): Point {
        ফেরত Point { x, y }
    }

    ফাংশন sum(নিজ): int {
        ফেরত নিজ.x + নিজ.y
    }

    ফাংশন moveBy(পরিবর্তনশীল নিজ, dx: int) {
        নিজ.x += dx
    }
}

ফাংশন main() {
    চলক p = Point.new(1, 2)
    p.moveBy(5)
    লাইনলিখুন(p)
    লাইনলিখুন(p.sum())
}
```

```
Point { x: 6, y: 2 }
8
```

## লক্ষ করুন {#notes}

- `self` ছাড়া একটি মেথড টাইপের ওপর ডাকা হয়: `Point.new(1, 2)`।
- `self` মানটি পড়ে, `mut self` বদলায়, `move self` নিয়ে নেয়।
- `Point { x, y }` হলো `Point { x: x, y: y }`-এর সংক্ষেপ।
- ফিল্ড ও মেথড `public` চিহ্ন না দিলে তাদের ফাইলের ভেতরেই থাকে।

## আরও দেখুন {#see-also}

- [`struct`](../keywords/struct.md)
- [ইন্টারফেস](interfaces.md)
