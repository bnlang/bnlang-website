# std.args {#stdargs}

কমান্ড লাইন পড়া: `--verbose`, `-v` ও `--out file`-এর মতো অপশন, আর বাকি আর্গুমেন্ট।

## উদাহরণ {#example}

```
আমদানি std.args

ফাংশন main() {
    চলক a = args.parse()
    ধরি verbose = a.flag("verbose", "v")
    ধরি out = a.value("out", "o") অথবা { string.থেকে("a.txt") }
    লাইনলিখুন("verbose {verbose}, out {out}")
    প্রতি file মধ্যে a.rest() {
        লাইনলিখুন("file {file}")
    }
}
```

`bnl run main.bnl -- -v --out b.txt x.bnl`:

```
verbose true, out b.txt
file x.bnl
```

## লক্ষ করুন {#notes}

- `--` অপশন শেষ করে: এর পরের সব `rest()`-এ থাকে, `-` দিয়ে শুরু হলেও।
- `unknown()` এমন একটি অপশন দেয় যা প্রোগ্রাম চায়নি।

## আরও দেখুন {#see-also}

- [`std.process`](std-process.md)
- [সব মডিউল](../library.md)
