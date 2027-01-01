# std.command {#stdcommand}

অন্য প্রোগ্রাম চালু করা: আর্গুমেন্ট, ফোল্ডার, environment, ইনপুট ও আউটপুট, সময়সীমা।

## উদাহরণ {#example}

```
আমদানি std.process { Command }

ফাংশন main(): ! {
    ধরি r = Command.new("git").args(&["--version"]).output()?
    লাইনলিখুন(r.success())
    লাইনলিখুন(r.outText().startsWith("git version"))
}
```

git ইনস্টল থাকলে:

```
true
true
```

## লক্ষ করুন {#notes}

- `std.process`-ও এই নামগুলো দেয়: `import std.process { Command }`।
- `.timeout(...)` বেশি সময় নেওয়া প্রোগ্রাম বন্ধ করে; `process.shell("...")` একটি shell লাইন চালায়।

## আরও দেখুন {#see-also}

- [`std.process`](std-process.md)
- [সব মডিউল](../library.md)
