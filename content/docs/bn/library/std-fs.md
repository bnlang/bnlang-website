# std.fs {#stdfs}

ফাইল ও ফোল্ডার: পুরো ফাইল পড়া ও লেখা, ফোল্ডার বানানো ও মোছা।

## উদাহরণ {#example}

```
আমদানি std.fs

ফাংশন main(): ! {
    fs.ফাইললিখুন("notes.txt", "buy rice\n")?
    fs.ফাইলেযোগ("notes.txt", "call Raju\n")?
    লিখুন(fs.ফাইলপড়ুন("notes.txt")?)
    লাইনলিখুন(fs.আছে("notes.txt"))
    fs.ফাইলমুছুন("notes.txt")?
}
```

```
buy rice
call Raju
true
```

## লক্ষ করুন {#notes}

- ত্রুটির বার্তায় পথের নাম থাকে: `cannot open notes.txt: file not found`।
- `File.open` ও `File.create` একটু একটু করে পড়ে ও লেখে।

## আরও দেখুন {#see-also}

- [`std.path`](std-path.md)
- [`core.io`](core-io.md)
- [সব মডিউল](../library.md)
