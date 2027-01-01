# ত্রুটিলিখুন (eprint) {#eprint}

`eprint` (বাংলা: `ত্রুটিলিখুন`) standard error-এ একটি মান লেখে, লাইন না ভেঙে।

## রূপ {#form}

```
eprint(value)
```

## উদাহরণ {#example}

```
ফাংশন main() {
    ত্রুটিলিখুন("warning: ")
    ত্রুটিলিখুন("disk almost full\n")
    লাইনলিখুন("saved")
}
```

```
saved
```

standard error-এ:

```
warning: disk almost full
```

## লক্ষ করুন {#notes}

- standard error বার্তার জন্য, ফলের জন্য নয়: `>` দিয়ে এটি ফাইলে যায় না।

## আরও দেখুন {#see-also}

- [`eprintln`](eprintln.md)
- [`print`](print.md)
- [সব গ্লোবাল](../globals.md)
