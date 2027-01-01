# std.io {#stdio}

ব্যবহারকারী যা টাইপ করেন তা পড়া (standard input), আর কনসোলকে প্রবাহ হিসেবে।

## উদাহরণ {#example}

```
আমদানি std.io

ফাংশন main() {
    লিখুন("your name: ")
    যদি ধরি name = io.লাইনপড়ুন() {
        লাইনলিখুন("hello {name}")
    }
}
```

`Mina` ইনপুট হিসেবে দিলে (`echo Mina | bnl run`):

```
your name: hello Mina
```

## লক্ষ করুন {#notes}

- ইনপুট শেষ হলে `readLine` `null` দেয়।
- Windows কনসোলে টাইপ করা বাংলাও UTF-8 হিসেবে আসে।
- লেখার জন্য `print` ও `println`।

## আরও দেখুন {#see-also}

- [`print`](../globals/print.md)
- [`core.io`](core-io.md)
- [সব মডিউল](../library.md)
