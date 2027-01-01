# নিশ্চিতকরুন (assert) {#assert}

`assert` (বাংলা: `নিশ্চিতকরুন`) একটি শর্ত মিথ্যা হলে প্রোগ্রাম থামিয়ে দেয়, জায়গাটি বলে।

## রূপ {#form}

```
assert(condition)
```

## উদাহরণ {#example}

```
ফাংশন main() {
    ধরি total = 2 + 2
    assert(total == 4)
    লাইনলিখুন("total is fine")
    assert(total == 5)
    লাইনলিখুন("not reached")
}
```

```
total is fine
```

standard error-এ:

```
panic: assert failed: main.bnl:5: total == 5
```

## লক্ষ করুন {#notes}

- টেস্ট (`bnl test`) ফল যাচাই করতে এটি ব্যবহার করে।

## আরও দেখুন {#see-also}

- [`panic`](panic.md)
- [সব গ্লোবাল](../globals.md)
