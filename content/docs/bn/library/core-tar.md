# core.tar {#coretar}

Tar আর্কাইভ: মেমরিতে লেখা ও পড়া।

## উদাহরণ {#example}

```
আমদানি core.tar
আমদানি core.tar { TarWriter }

ফাংশন main(): ! {
    চলক t = TarWriter.new()
    t.addFile("hello.txt", "Hello".bytes(), 0o644)?
    ধরি archive = t.finish()
    প্রতি e মধ্যে tar.read(archive.উপাদান())? {
        লাইনলিখুন("{e.name}: {e.data.দৈর্ঘ্য()} bytes")
    }
}
```

```
hello.txt: 5 bytes
```

## লক্ষ করুন {#notes}

- `core.compress`-এর সঙ্গে এটি একটি `.tar.gz` হয়।
- পড়ার সময় pax ও GNU হেডারের লম্বা নামও নেয়।

## আরও দেখুন {#see-also}

- [`core.compress`](core-compress.md)
- [সব মডিউল](../library.md)
