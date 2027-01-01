# নাল (null) {#null}

`null` (বাংলা: `নাল`) মানে কোনো মান নেই, এমন টাইপের জন্য যা তা মেনে নেয়: `T?`।

## রূপ {#form}

```
ফাংশন find(): Type? { ফেরত নাল }
```

## উদাহরণ {#example}

```
ফাংশন find(names: &[]&str, wanted: &str): usize? {
    প্রতি i মধ্যে 0..names.len() {
        যদি names[i] == wanted { ফেরত i }
    }
    ফেরত নাল
}

ফাংশন main() {
    ধরি names = ["Mina", "Raju"]
    যদি ধরি i = find(&names, "Raju") { লাইনলিখুন("found at {i}") }
    যদি find(&names, "Rina") == নাল { লাইনলিখুন("no Rina") }
}
```

```
found at 1
no Rina
```

## লক্ষ করুন {#notes}

- `if let x = value { ... }` চলে শুধু যখন একটি মান থাকে।
- সাধারণ `T` কখনো `null` হয় না।

## আরও দেখুন {#see-also}

- [`or`](or.md)
- [ত্রুটি ও null](../guides/syntax.md#errors-and-null)
- [কি-ওয়ার্ড](../keywords.md)
