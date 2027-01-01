# core.compress {#corecompress}

কম্প্রেশন: DEFLATE, gzip ও zlib, তাদের চেকসামসহ।

## উদাহরণ {#example}

```
আমদানি core.compress

ফাংশন main(): ! {
    ধরি data = "hello hello hello hello hello".bytes()
    ধরি packed = compress.gzip(data, 9)
    ধরি back = compress.gunzip(packed.উপাদান())?
    লাইনলিখুন("{data.len()} -> {packed.দৈর্ঘ্য()} -> {back.দৈর্ঘ্য()} bytes")
}
```

```
29 -> 28 -> 29 bytes
```

## লক্ষ করুন {#notes}

- লেভেল ০ (শুধু রাখা) থেকে ৯ (সবচেয়ে ছোট)।
- `...Limit` রূপগুলো একটি আকারের পরে থামে, "zip bomb"-এর বিরুদ্ধে; বাকিগুলো ১ GiB পর্যন্ত দেয়।

## আরও দেখুন {#see-also}

- [`core.tar`](core-tar.md)
- [`std.zip`](std-zip.md)
- [সব মডিউল](../library.md)
