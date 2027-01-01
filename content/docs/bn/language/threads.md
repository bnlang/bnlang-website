# থ্রেড {#threads}

একটি থ্রেড প্রোগ্রামের বাকি অংশের সঙ্গে একই সময়ে, আরেকটি কোরে চলে। `std.thread` সেগুলো চালু করে, `std.sync` তাদের মধ্যে ডেটা ভাগ করে।

## উদাহরণ {#example}

```
আমদানি std.sync { Receiver }
আমদানি std.thread

ফাংশন main() {
    ধরি inbox: Receiver[string] = Receiver.new()
    ধরি first = inbox.sender()
    ধরি second = first.share()

    ধরি a = thread.spawn(সরান () => { first.send(string.থেকে("hello from a")) })
    ধরি b = thread.spawn(সরান () => { second.send(string.থেকে("hello from b")) })
    a.join()
    b.join()

    চলক count = 0
    যতক্ষণ count < 2 {
        যদি ধরি message = inbox.receive() {
            count += 1
        }
    }
    লাইনলিখুন("{count} messages")

    ধরি sum = thread.spawn(সরান () => {
        চলক total: i64 = 0
        প্রতি i মধ্যে 1..=100 { total += i }
        ফেরত total
    })
    লাইনলিখুন(sum.join())
}
```

```
2 messages
5050
```

## লক্ষ করুন {#notes}

- `thread.spawn` একটি `move` ক্লোজার নেয়; `join()` অপেক্ষা করে আর তার ফল দেয়।
- একটি চ্যানেল (`Receiver`, `Sender`) থ্রেডগুলোর মধ্যে মান পাঠায়; `Mutex` ও `Atomic` একটি মান ভাগ করে।
- যে ডেটা ভাগ করা নিরাপদ নয় (`Send` নয়), কম্পাইলার তাকে অন্য থ্রেডে যেতে দেয় না।

## আরও দেখুন {#see-also}

- [অ্যাসিঙ্ক](async.md)
- [ক্লোজার](closures.md)
