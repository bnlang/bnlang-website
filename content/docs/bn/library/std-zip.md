# std.zip {#stdzip}

Zip আর্কাইভ: পড়া ও লেখা।

## উদাহরণ {#example}

```
আমদানি std.zip { ZipReader, ZipWriter }

ফাংশন main(): ! {
    চলক w = ZipWriter.new()
    w.add("hello.txt", "Hello!".bytes())?
    w.save("bundle.zip")?

    ধরি zip = ZipReader.open("bundle.zip")?
    প্রতি e মধ্যে zip.entries().iter() {
        লাইনলিখুন("{e.name}: {e.size} bytes")
    }
}
```

```
hello.txt: 6 bytes
```

## লক্ষ করুন {#notes}

- `extractAll` `..` বা শুরুতে `/` থাকা নাম নেয় না, যা ফোল্ডারের বাইরে লিখত।
- এনক্রিপ্ট করা entry নেওয়া হয় না।

## আরও দেখুন {#see-also}

- [`core.compress`](core-compress.md)
- [সব মডিউল](../library.md)
