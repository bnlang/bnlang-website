# ইন্টারফেস {#interfaces}

একটি ইন্টারফেস সেই মেথডগুলোর নাম দেয় যা একটি টাইপের থাকতে হবে; `implement` একটি টাইপের জন্য সেগুলো দেয়।

## উদাহরণ {#example}

```
ইন্টারফেস Shape {
    ফাংশন area(নিজ): f64
}

গঠন Square {
    side: f64
}

প্রয়োগ Shape জন্য Square {
    ফাংশন area(নিজ): f64 {
        ফেরত নিজ.side * নিজ.side
    }
}

ফাংশন describe[S: Shape](s: &S) {
    লাইনলিখুন("area {s.area()}")
}

ফাংশন main() {
    describe(&Square { side: 3.0 })
}
```

```
area 9.0
```

## লক্ষ করুন {#notes}

- বিল্ট-ইন টাইপও ইন্টারফেস implement করতে পারে: `implement Shape for f64`।
- সীমা হিসেবে, `[S: Shape]`, একটি ফাংশন এমন যেকোনো টাইপ নেয় যার ইন্টারফেসটি আছে।
- বিল্ট-ইন ইন্টারফেসগুলো (`Display`, `Eq`, `Ord`, `Copy` ...) আছে আলাদা পাতায়।

## আরও দেখুন {#see-also}

- [`interface`](../keywords/interface.md)
- [Display, Eq, Ord, Copy](../builtins/interfaces.md)
