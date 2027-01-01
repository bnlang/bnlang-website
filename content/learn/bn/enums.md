# এনাম {#enums}

একটি **এনাম** (enum) এমন একটি মান যা কয়েকটি **রূপের** একটি, আর প্রতিটি রূপ নিজের ডেটা বহন করতে পারে। `match` প্রতিটি সামলায়।

## রূপ ও match {#variants-and-match}

`match`-কে প্রতিটি রূপ ধরতে হয়, তাই নতুন একটি রূপ ভুলে যাওয়া যায় না।

```
গণন Payment {
    Cash
    Card(last4: &str)
    Mobile(number: &str)
}

ফাংশন describe(p: &Payment): string {
    ফেরত মিল p {
        .Cash => string.থেকে("cash")
        .Card(last4) => string.থেকে("card ending {last4}")
        .Mobile(number) => string.থেকে("mobile {number}")
    }
}

ফাংশন main() {
    ধরি payments = [Payment.Cash, Payment.Card("4242"), Payment.Mobile("01700000000")]
    প্রতি p মধ্যে payments {
        লাইনলিখুন(describe(&p))
    }
}
```

```
cash
card ending 4242
mobile 01700000000
```

## অনুশীলনী {#exercises}

1. `Red`, `Yellow` ও `Green` নিয়ে একটি `Light` এনাম বানান, আর একটি ফাংশন যা বলে প্রতিটিতে চালক কী করেন।
2. একটি `Blinking(seconds: int)` রূপ যোগ করুন আর সেটি সামলান।

এরপর: ত্রুটি, এমন কাজের জন্য যা ব্যর্থ হতে পারে।
