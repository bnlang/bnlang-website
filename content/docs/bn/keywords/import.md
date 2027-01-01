# আমদানি (import) {#import}

`import` (বাংলা: `আমদানি`) আরেকটি মডিউল ব্যবহার করে: লাইব্রেরির, একটি প্যাকেজের, অথবা প্রোগ্রামেরই একটি ফাইলের।

## রূপ {#form}

```
আমদানি std.fs
আমদানি std.time { Duration }
আমদানি core.text যেমন t
```

## উদাহরণ {#example}

```
আমদানি std.time { Duration }
আমদানি core.text

ফাংশন main() {
    ধরি d = Duration.seconds(2)
    লাইনলিখুন(d)
    লাইনলিখুন(text.words("one two three").দৈর্ঘ্য())
}
```

```
2s
3
```

## লক্ষ করুন {#notes}

- `import std.fs` দেয় `fs` নামটি; `{ Duration }` নামগুলো এনে দেয়, যাতে আলাদা করে ব্যবহার করা যায়।
- `as` মডিউলটিকে আরেকটি নাম দেয়।

## আরও দেখুন {#see-also}

- [`public`](public.md)
- [`as`](as.md)
- [প্যাকেজ](../guides/packages.md)
- [কি-ওয়ার্ড](../keywords.md)
