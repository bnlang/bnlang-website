# std.test {#stdtest}

`bnl test` যা বানায় তার অংশ: এটি প্রোগ্রামকে বলে কোন `@test` ফাংশন চালাতে হবে।

## উদাহরণ {#example}

```
আমদানি std.test

ফাংশন main() {
    ধরি started = test.testIndex() != 4294967295
    লাইনলিখুন(started)
}
```

`bnl test` নয়, `bnl run` দিয়ে চালালে:

```
false
```

## লক্ষ করুন {#notes}

- প্রোগ্রাম এটি খুব কমই ব্যবহার করে: `@test` ফাংশন লিখে `bnl test` চালান।

## আরও দেখুন {#see-also}

- [`@test`](../attributes/test.md)
- [`bnl test`](../tools/test.md)
- [সব মডিউল](../library.md)
