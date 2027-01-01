# মালিকানা ও ধার {#ownership-and-borrowing}

প্রতিটি মানের একজন মালিক, আর মালিক চলে গেলে মানটি মুক্ত হয়। `&` পড়ার জন্য ধার নেয়, `&mut` বদলানোর জন্য।

## উদাহরণ {#example}

```
ফাংশন length(text: &string): usize {
    ফেরত text.দৈর্ঘ্য()
}

ফাংশন addWorld(text: &পরিবর্তনশীল string) {
    text.যোগ(", world")
}

ফাংশন main() {
    চলক s = string.থেকে("hello")
    লাইনলিখুন(length(&s))
    addWorld(&পরিবর্তনশীল s)
    লাইনলিখুন(s)

    ধরি t = s
    ধরি u = t.অনুলিপি()
    লাইনলিখুন("{t} / {u}")
}
```

```
5
hello, world
hello, world / hello, world
```

## লক্ষ করুন {#notes}

- `let t = s` `s`-কে সরায়: এরপর `s` ব্যবহার করা যায় না। `.copy()` দ্বিতীয় একটি মান বানায়।
- সংখ্যা, `bool`, `char` ও রেফারেন্স কপি হয়, সরে না।
- একটি মান `&mut` দিয়ে ধার থাকা অবস্থায় আর কিছু সেটি ব্যবহার করতে পারে না।
- এসবই কম্পাইলের সময় যাচাই হয়; কোনো garbage collector নেই।

## আরও দেখুন {#see-also}

- [রেফারেন্স: & ও *](../operators/references.md)
- [`move`](../keywords/move.md)
- [মেমরি](../guides/memory.md)
