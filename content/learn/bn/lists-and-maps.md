# লিস্ট ও ম্যাপ {#lists-and-maps}

একটি **লিস্ট** মানগুলো ক্রমে রাখে; একটি **ম্যাপ** চাবি (key) দিয়ে একটি মান খুঁজে দেয়।

## লিস্ট {#lists}

`push` শেষে যোগ করে, `len()` গোনে, `list[i]` একটি আইটেম পড়ে (০ থেকে)।

```
ফাংশন main() {
    চলক marks: তালিকা[int] = [72, 85, 64]
    marks.যোগ(90)
    লাইনলিখুন(marks)
    লাইনলিখুন("{marks.দৈর্ঘ্য()} marks, the first is {marks[0]}")

    চলক total = 0
    প্রতি m মধ্যে marks {
        total += m
    }
    লাইনলিখুন("Total: {total}")
}
```

```
[72, 85, 64, 90]
4 marks, the first is 72
Total: 311
```

## ম্যাপ {#maps}

`map[key] = value` একটি মান রাখে। `map[key]` কিছু না-ও পেতে পারে, তাই এটি একটি `T?` দেয়: `if let` ব্যবহার করুন, অথবা এর জায়গায় একটি মানের জন্য `or { ... }`।

```
ফাংশন main() {
    চলক capitals: অভিধান[&str, &str] = [:]
    capitals["Bangladesh"] = "Dhaka"
    capitals["Nepal"] = "Kathmandu"

    যদি ধরি city = capitals["Bangladesh"] {
        লাইনলিখুন("The capital is {city}")
    }
    ধরি unknown = capitals["Mars"] অথবা { "unknown" }
    লাইনলিখুন(unknown)
    লাইনলিখুন("{capitals.দৈর্ঘ্য()} countries")
}
```

```
The capital is Dhaka
unknown
2 countries
```

## অনুশীলনী {#exercises}

1. পাঁচটি তাপমাত্রা একটি লিস্টে রাখুন আর সবচেয়ে বেশিটি প্রিন্ট করুন।
2. একটি বাক্যে প্রতিটি শব্দ কতবার আছে, একটি `Map[&str, int]` দিয়ে গুনুন।

এরপর: স্ট্রাক্ট, যাতে নিজের টাইপ তৈরি করা যায়।
