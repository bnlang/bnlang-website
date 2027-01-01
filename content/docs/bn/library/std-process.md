# std.process {#stdprocess}

চলমান প্রোগ্রাম: তার আর্গুমেন্ট, আর একটি এক্সিট কোড দিয়ে শেষ করা।

## উদাহরণ {#example}

```
আমদানি std.process

ফাংশন main() {
    ধরি args = process.তথ্যসমূহ()
    যদি args.দৈর্ঘ্য() < 2 {
        ত্রুটিলাইনলিখুন("usage: tool FILE")
        process.প্রস্থান(2)
    }
    লাইনলিখুন("file: {args.ঘরে(1)}")
}
```

`bnl run main.bnl -- data.txt`:

```
file: data.txt
```

## লক্ষ করুন {#notes}

- `args.at(0)` হলো প্রোগ্রামটি নিজে।
- শেষ করার সাধারণ উপায় `main` থেকে ফেরা; `exit` ভেতরের গভীর থেকে থামানোর জন্য।

## আরও দেখুন {#see-also}

- [`std.args`](std-args.md)
- [`std.command`](std-command.md)
- [সব মডিউল](../library.md)
