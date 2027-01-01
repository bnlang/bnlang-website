# অসমলয় (async) {#async}

`async` (বাংলা: `অসমলয়`) এমন একটি ফাংশন তৈরি করে যা থ্রেড আটকে না রেখে অপেক্ষা করতে পারে।

## রূপ {#form}

```
অসমলয় ফাংশন name(): Type { ... }
```

## উদাহরণ {#example}

```
আমদানি std.task
আমদানি std.time { Duration }

অসমলয় ফাংশন slowDouble(x: int): int {
    অপেক্ষা task.sleep(Duration.millis(10))
    ফেরত x * 2
}

ফাংশন main() {
    ধরি n = task.block(slowDouble(21))
    লাইনলিখুন(n)
}
```

```
42
```

## লক্ষ করুন {#notes}

- এটি ডাকলে একটি `Future` পাওয়া যায়; [`await`](await.md) তার ফলের জন্য অপেক্ষা করে।
- async নয় এমন ফাংশন থেকে, যেমন `main`, একটি চালায় `task.block` (std.task)।

## আরও দেখুন {#see-also}

- [`await`](await.md)
- [কি-ওয়ার্ড](../keywords.md)
