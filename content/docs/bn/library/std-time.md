# std.time {#stdtime}

সময়: কোনো কাজে কত সময় লাগে মাপা, অপেক্ষা, তারিখ ও টাইম জোন।

## উদাহরণ {#example}

```
আমদানি std.time
আমদানি std.time { Duration }

ফাংশন main(): ! {
    ধরি start = time.এখন()
    time.sleepFor(Duration.millis(20))
    লাইনলিখুন(start.elapsedMillis() >= 20)
    ধরি d = time.parseIso("2026-12-30T14:30:00+06:00")?
    লাইনলিখুন(d)
    লাইনলিখুন(d.formatAs("DD MMM YYYY, HH:mm"))
}
```

```
true
2026-12-30T08:30:00Z
30 Dec 2026, 08:30
```

## লক্ষ করুন {#notes}

- `time.now()` মাপার জন্য কম্পিউটারের ঘড়ি, তারিখ নয়।
- `time.utcNow()` একটি `DateTime` দেয়; `formatAs` আপনার মতো করে লেখে।

## আরও দেখুন {#see-also}

- [`std.task`](std-task.md)
- [সব মডিউল](../library.md)
