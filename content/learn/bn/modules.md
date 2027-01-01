# মডিউল ও প্যাকেজ {#modules-and-packages}

একটি প্রোগ্রাম কয়েকটি ফাইলে ভাগ করা যায়। প্রতিটি ফাইল একটি **মডিউল**; `import` একটি ব্যবহার করে, আর `public` চিহ্ন দেয় অন্য ফাইল কী ব্যবহার করতে পারবে।

## দুই ফাইলের একটি প্রোগ্রাম {#a-program-of-two-files}

`bnl new shop` ফোল্ডারটি তৈরি করে। `main.bnl`-এর পাশে `prices.bnl` লিখুন:

```
// Prices of the shop, in taka
প্রকাশ্য ফাংশন priceOf(item: &str): int? {
    যদি item == "rice" { ফেরত 70 }
    যদি item == "lentils" { ফেরত 120 }
    ফেরত নাল
}

প্রকাশ্য ফাংশন withVat(price: int): int {
    ফেরত price + price * 15 / 100
}
```

প্রোগ্রামের একটি ফাইল হলো `app.<name>`:

```
আমদানি app.prices

ফাংশন main() {
    যদি ধরি p = prices.priceOf("rice") {
        println("rice: {p}, with VAT: {prices.withVat(p)}")
    }
    যদি prices.priceOf("fish") == নাল {
        println("no fish today")
    }
}
```

```
bnl run
```

```
rice: 70, with VAT: 80
no fish today
```

## প্যাকেজ {#packages}

প্যাকেজ হলো অন্য একটি রিপোজিটরির কোড। `bnl add` এটিকে `bnl.toml`-এ রাখে, আর এটি তার নাম দিয়ে import হয়:

```
bnl add https://github.com/bnlang/postgres
```

## অনুশীলনী {#exercises}

1. আগের একটি অধ্যায়ের প্রোগ্রামের ফাংশনগুলো আলাদা একটি ফাইলে সরান।
2. প্যাকেজ পাতায় একটি প্যাকেজ খুঁজুন আর তার README পড়ুন।

এরপর: ফাইল, যাতে প্রোগ্রাম শেষ হওয়ার পরেও ডেটা থাকে।
