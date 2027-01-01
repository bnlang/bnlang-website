# std.env {#stdenv}

Environment variable ও বর্তমান ফোল্ডার।

## উদাহরণ {#example}

```
আমদানি std.env

ফাংশন main() {
    ধরি name = env.get("USERNAME") অথবা { env.get("USER") অথবা { string.থেকে("someone") } }
    লাইনলিখুন(name.দৈর্ঘ্য() > 0)
    লাইনলিখুন(env.get("NO_SUCH_VARIABLE") == নাল)
}
```

```
true
true
```

## লক্ষ করুন {#notes}

- সেট না থাকা variable-এর জন্য `env.get` `null` দেয়।
- `env.set` এই প্রোগ্রাম আর এর চালু করা প্রোগ্রামের জন্য এটি বদলায়।

## আরও দেখুন {#see-also}

- [`std.process`](std-process.md)
- [সব মডিউল](../library.md)
