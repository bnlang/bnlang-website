# std.path {#stdpath}

লেখা হিসেবে ফাইলের পথ: জোড়া ও ভাঙা।

## উদাহরণ {#example}

```
আমদানি std.path

ফাংশন main() {
    ধরি p = path.join("docs", "notes.txt")
    লাইনলিখুন(p)
    লাইনলিখুন(path.fileName(&p))
    লাইনলিখুন(path.extension(&p))
    লাইনলিখুন(path.parent(&p))
}
```

```
docs/notes.txt
notes.txt
txt
docs
```

## লক্ষ করুন {#notes}

- এখানের কিছুই ডিস্কে হাত দেয় না।
- `/` ও `\` দুটিই ফোল্ডার আলাদা করে; `join` `/` যোগ করে।

## আরও দেখুন {#see-also}

- [`std.fs`](std-fs.md)
- [সব মডিউল](../library.md)
