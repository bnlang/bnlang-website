# core.atomic {#coreatomic}

মেমরিতে পূর্ণসংখ্যার atomic অপারেশন, থ্রেডের মধ্যে মেমরি ভাগ করা কোডের জন্য।

## উদাহরণ {#example}

```
আমদানি core.atomic { atomicAdd, atomicLoad }

ফাংশন main() {
    চলক n: i64 = 5
    অনিরাপদ {
        ধরি before = atomicAdd(&পরিবর্তনশীল n যেমন *পরিবর্তনশীল i64, 3)
        লাইনলিখুন("{before} -> {atomicLoad(&n যেমন *ধ্রুবক i64)}")
    }
}
```

```
5 -> 8
```

## লক্ষ করুন {#notes}

- এগুলো raw pointer নেয়, তাই `unsafe { }`-এর ভেতরে ডাকা হয়।
- বেশিরভাগ প্রোগ্রাম এর বদলে `std.sync` (`Mutex`, `Atomic`, চ্যানেল) ব্যবহার করে।

## আরও দেখুন {#see-also}

- [`std.thread`](std-thread.md)
- [সব মডিউল](../library.md)
