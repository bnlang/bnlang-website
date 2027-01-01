# core.io {#coreio}

বাইটের প্রবাহ: একটি `Reader` বাইট দেয়, একটি `Writer` বাইট নেয়, আর দুটিরই বাফার করা রূপ।

## উদাহরণ {#example}

```
আমদানি core.bytes { Buffer }
আমদানি core.io { BufferedReader }

ফাংশন main(): ! {
    ধরি input = Buffer.from("one\ntwo\nthree\n".bytes())
    চলক lines = BufferedReader.new(input)
    চলক line = string.নতুন()
    চলক n = 0
    যতক্ষণ lines.readLine(&পরিবর্তনশীল line)? { n += 1 }
    লাইনলিখুন("{n} lines")
}
```

```
3 lines
```

## লক্ষ করুন {#notes}

- ফাইল, কনসোল, নেটওয়ার্ক সংযোগ ও `Buffer` সবই Reader ও Writer।
- `BufferedWriter` ছোট ছোট লেখা জমায়; শেষে `flush()` ডাকুন।

## আরও দেখুন {#see-also}

- [`core.bytes`](core-bytes.md)
- [`std.fs`](std-fs.md)
- [সব মডিউল](../library.md)
