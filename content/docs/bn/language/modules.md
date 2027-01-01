# ফাইল ও মডিউল {#files-and-modules}

প্রতিটি `.bnl` ফাইল একটি মডিউল। `import` আরেকটি ব্যবহার করে: প্রোগ্রামের একটি ফাইল, লাইব্রেরি, অথবা একটি প্যাকেজ।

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

- প্রোগ্রামের নিজের ফাইলগুলো `app.<name>`; লাইব্রেরির গুলো `core.<name>`, `alloc.<name>` ও `std.<name>`; একটি প্যাকেজের গুলো শুরু হয় তার নাম দিয়ে।
- `import app.shapes { Square }` শুধু `Square` নামটি নিয়ে আসে।
- শুধু `public` চিহ্ন দেওয়া নামই অন্য ফাইল থেকে ব্যবহার করা যায়।

## আরও দেখুন {#see-also}

- [`import`](../keywords/import.md)
- [`public`](../keywords/public.md)
- [প্যাকেজ](../guides/packages.md)
