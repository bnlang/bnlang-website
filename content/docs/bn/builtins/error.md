# Error {#error}

একটি `T!`-এর ত্রুটি: মানুষের জন্য একটি বার্তা, আর কোডের জন্য একটি ধরন।

## মেথড {#methods}

| | বাংলা | |
|---|---|---|
| `err.message` | `বার্তা` | বার্তাটি |
| `err.kind` |  | ধরনটি: `NotFound`, `TimedOut` ... |
| `err.is(kind)` |  | এটি এই ধরনের কি না |
| `Error.new(message)` | `নতুন` | বার্তাসহ একটি ত্রুটি |
| `f().context(text)` |  | একই ত্রুটি, বার্তাটি `text: `-এর পরে |

## উদাহরণ {#example}

```
আমদানি std.fs

ফাংশন main() {
    ধরি text = fs.ফাইলপড়ুন("missing.txt") অথবা err {
        লাইনলিখুন(err.বার্তা)
        লাইনলিখুন(err.is(ErrorKind.NotFound))
        ফেরত
    }
    লাইনলিখুন(text)
}
```

```
cannot open missing.txt: file not found
true
```

## লক্ষ করুন {#notes}

- `"{err}"` ও `println(err)` বার্তাটি দেখায়।
- `return error("text")` সেই বার্তাসহ একটি `Error` তৈরি করে।

## আরও দেখুন {#see-also}

- [`T!`](result.md)
- [`error`](../globals/error.md)
- [সব বিল্ট-ইন](../builtins.md)
