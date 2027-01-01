# আতঙ্ক (panic) {#panic}

`panic` (বাংলা: `আতঙ্ক`) প্রোগ্রাম সঙ্গে সঙ্গে থামিয়ে দেয়।

## রূপ {#form}

```
panic(message)
```

## উদাহরণ {#example}

```
ফাংশন share(total: int, people: int): int {
    যদি people == 0 { আতঙ্ক("share: no people") }
    ফেরত total / people
}

ফাংশন main() {
    লাইনলিখুন(share(100, 4))
    লাইনলিখুন(share(100, 0))
}
```

```
25
```

standard error-এ:

```
panic: share: no people at main.bnl:2:22
```

## লক্ষ করুন {#notes}

- এটি standard error-এ `panic: message` আর জায়গাটি লেখে, তারপর ১০১ কোডে বের হয়।
- এটি প্রোগ্রামের ভুলের জন্য; যে ত্রুটি প্রোগ্রামের সামলানো উচিত, তার জন্য [`error`](error.md)।

## আরও দেখুন {#see-also}

- [`assert`](assert.md)
- [`error`](error.md)
- [সব গ্লোবাল](../globals.md)
