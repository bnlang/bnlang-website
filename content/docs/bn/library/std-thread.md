# std.thread {#stdthread}

থ্রেড: এমন কাজ যা প্রোগ্রামের বাকি অংশের সঙ্গে একই সময়ে চলে।

## উদাহরণ {#example}

```
আমদানি std.thread

ফাংশন main() {
    ধরি worker = thread.spawn(সরান () => {
        চলক sum: i64 = 0
        প্রতি i মধ্যে 1..=1000 { sum += i }
        ফেরত sum
    })
    লাইনলিখুন(worker.join())
}
```

```
500500
```

## লক্ষ করুন {#notes}

- ক্লোজারকে তার ব্যবহৃত সবকিছুর মালিক হতে হবে (`move`), আর সবই `Send` হতে হবে।
- ভাগ করার জন্য `std.sync`-এ আছে `Mutex`, `Atomic` ও চ্যানেল।

## আরও দেখুন {#see-also}

- [থ্রেড](../language/threads.md)
- [`std.task`](std-task.md)
- [সব মডিউল](../library.md)
