# bnl run {#bnl-run}

`bnl run` একটি প্রোগ্রাম বিল্ড করে চালায়।

## রূপ {#form}

```
bnl run [file] [-- arguments]
```

## উদাহরণ {#example}

```
bnl run
```

```
Hello from hello!
2 + 3 = 5
```

প্রোগ্রামের আর্গুমেন্ট `--`-এর পরে যায়:

```
আমদানি std.args

ফাংশন main() {
    প্রতি a মধ্যে args.parse().rest() {
        লাইনলিখুন("got {a}")
    }
}
```

```
bnl run args.bnl -- one two
```

```
got one
got two
```

## লক্ষ করুন {#notes}

- ফাইল না দিলে এটি এই ফোল্ডারের `main.bnl` চালায়।
- `--release` অপটিমাইজ করা বিল্ড চালায়।
- মাইক্রোকন্ট্রোলার টার্গেটে এটি প্রোগ্রামটি বোর্ডে কপি করে।

## আরও দেখুন {#see-also}

- [`bnl build`](build.md)
- [bnl কমান্ড](../tools.md)
