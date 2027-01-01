# std.signal {#stdsignal}

Ctrl+C বা সিস্টেমের থামার অনুরোধে পরিষ্কারভাবে থামা।

## উদাহরণ {#example}

```
আমদানি std.signal
আমদানি std.time

ফাংশন main() {
    চলক rounds = 0
    যতক্ষণ !signal.থামার_অনুরোধ() && rounds < 3 {
        rounds += 1
        time.ঘুম(10)
    }
    লাইনলিখুন("stopped after {rounds} rounds")
}
```

```
stopped after 3 rounds
```

## লক্ষ করুন {#notes}

- এটি ছাড়া Ctrl+C প্রোগ্রাম সঙ্গে সঙ্গে বন্ধ করে; এটি থাকলে প্রোগ্রামকে জানানো হয় আর সে নিজে শেষ হয়।
- দ্বিতীয় Ctrl+C সঙ্গে সঙ্গে বন্ধ করে।
- `waitForStop()` অপেক্ষা করে; `await signal.stopped()` এর async রূপ।

## আরও দেখুন {#see-also}

- [সব মডিউল](../library.md)
