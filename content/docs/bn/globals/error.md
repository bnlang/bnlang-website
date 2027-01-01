# ব্যর্থ (error) {#error}

`error` (বাংলা: `ব্যর্থ`) একটি ফাংশন একটি ত্রুটি দিয়ে শেষ করে।

## রূপ {#form}

```
ফেরত error(value)
```

## উদাহরণ {#example}

```
ফাংশন parseAge(text: &str): i64! {
    ধরি n = text.parseInt() অথবা { ফেরত ব্যর্থ("not a number: {text}") }
    যদি n < 0 { ফেরত ব্যর্থ("an age cannot be negative") }
    ফেরত n
}

ফাংশন main() {
    লাইনলিখুন(parseAge("21") অথবা { 0 })
    ধরি age = parseAge("-3") অথবা err {
        লাইনলিখুন("bad age: {err}")
        ফেরত
    }
    লাইনলিখুন(age)
}
```

```
21
bad age: an age cannot be negative
```

## লক্ষ করুন {#notes}

- লেখা দিলে সেই বার্তাসহ একটি `Error` তৈরি হয়।
- এটি লেখা হয় এমন ফাংশনে যা ব্যর্থ হতে পারে: `T!`।

## আরও দেখুন {#see-also}

- [`panic`](panic.md)
- [সব গ্লোবাল](../globals.md)
