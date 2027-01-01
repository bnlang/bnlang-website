# ত্রুটিলাইনলিখুন (eprintln) {#eprintln}

`eprintln` (বাংলা: `ত্রুটিলাইনলিখুন`) standard error-এ একটি মান লেখে, তারপর লাইন ভাঙে।

## রূপ {#form}

```
eprintln(value)
```

## উদাহরণ {#example}

```
আমদানি std.fs

ফাংশন main() {
    ধরি data = fs.ফাইলপড়ুন("settings.txt") অথবা err {
        ত্রুটিলাইনলিখুন("cannot read the settings: {err}")
        ফেরত
    }
    লাইনলিখুন(data.দৈর্ঘ্য())
}
```

standard error-এ:

```
cannot read the settings: cannot open settings.txt: file not found
```

## লক্ষ করুন {#notes}

- সতর্কবার্তা ও ত্রুটির জন্য এটি ব্যবহার করুন, যাতে সেগুলো প্রোগ্রামের আউটপুটের সঙ্গে না মেশে।

## আরও দেখুন {#see-also}

- [`eprint`](eprint.md)
- [`println`](println.md)
- [সব গ্লোবাল](../globals.md)
