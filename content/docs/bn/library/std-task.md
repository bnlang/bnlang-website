# std.task {#stdtask}

async ফাংশন চালানো: একটি থ্রেডে টাস্ক ও টাইমার।

## উদাহরণ {#example}

```
আমদানি std.task
আমদানি std.time { Duration }

অসমলয় ফাংশন after(ms: i64, n: int): int {
    অপেক্ষা task.sleep(Duration.millis(ms))
    ফেরত n
}

অসমলয় ফাংশন run(): int {
    ধরি slow = অপেক্ষা task.timeout(Duration.millis(50), after(500, 1))
    লাইনলিখুন(slow == নাল)
    ফেরত অপেক্ষা after(10, 42)
}

ফাংশন main() {
    লাইনলিখুন(task.block(run()))
}
```

```
true
42
```

## লক্ষ করুন {#notes}

- `task.block` একটি future শেষ পর্যন্ত চালায়; `spawn`, `all` ও `timeout` সেগুলো মেলায়।
- টাস্কগুলো পালা করে চলে; কিছুই সমান্তরালে চলে না, তাই lock লাগে না।

## আরও দেখুন {#see-also}

- [অ্যাসিঙ্ক](../language/async.md)
- [`std.thread`](std-thread.md)
- [সব মডিউল](../library.md)
