# প্রকাশ্য (public) {#public}

`public` (বাংলা: `প্রকাশ্য`) একটি ফাংশন, টাইপ, ফিল্ড বা মেথডকে অন্য ফাইলে দেখা যায় এমন করে।

## উদাহরণ {#example}

```
// shapes.bnl
প্রকাশ্য গঠন Square {
    প্রকাশ্য side: f64
}

প্রকাশ্য ফাংশন area(s: &Square): f64 {
    ফেরত s.side * s.side
}

// main.bnl
আমদানি app.shapes
আমদানি app.shapes { Square }

ফাংশন main() {
    println(shapes.area(&Square { side: 2.0 }))
}
```

```
4.0
```

## লক্ষ করুন {#notes}

- `public` ছাড়া একটি নাম শুধু নিজের ফাইলেই দেখা যায়।
- প্রোগ্রামের নিজের ফাইলগুলো import হয় `app.<name>` হিসেবে: `import app.shapes`।
- একটি প্যাকেজ তা ব্যবহারকারী প্রোগ্রামকে শুধু তার public নামগুলো দেখায়।

## আরও দেখুন {#see-also}

- [`import`](import.md)
- [প্যাকেজ](../guides/packages.md)
- [কি-ওয়ার্ড](../keywords.md)
