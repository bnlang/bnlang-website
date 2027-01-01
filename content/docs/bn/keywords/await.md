# অপেক্ষা (await) {#await}

`await` (বাংলা: `অপেক্ষা`) একটি async ফাংশনের ফলের জন্য অপেক্ষা করে।

## রূপ {#form}

```
ধরি value = অপেক্ষা name()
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

- এটি শুধু একটি [`async`](async.md) ফাংশনের ভেতরে লেখা হয়।
- এটি অপেক্ষা করার সময় অন্য কাজগুলো চলে।

## আরও দেখুন {#see-also}

- [`async`](async.md)
- [কি-ওয়ার্ড](../keywords.md)
