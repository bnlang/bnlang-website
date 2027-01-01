# @hidden {#hidden}

`@hidden` (বাংলা: `@গোপন`) স্ট্রাক্ট প্রিন্ট করার সময় একটি ফিল্ড লুকিয়ে রাখে: এটি `***` হিসেবে দেখায়।

## রূপ {#form}

```
@hidden
field: Type
```

## উদাহরণ {#example}

```
গঠন Login {
    user: &str
    @গোপন
    password: &str
}

ফাংশন main() {
    ধরি login = Login { user: "mina", password: "secret" }
    লাইনলিখুন(login)
    লাইনলিখুন(login.password.len())
}
```

```
Login { user: mina, password: *** }
6
```

## লক্ষ করুন {#notes}

- ফিল্ডটি নিজে বদলায় না; শুধু তার প্রিন্ট করা রূপ।
- পাসওয়ার্ড, কি ও টোকেনের জন্য এটি ব্যবহার করুন, যাতে সেগুলো লগে চলে না যায়।

## আরও দেখুন {#see-also}

- [মান লেখা](../basics/printing.md)
- [সব অ্যাট্রিবিউট](../attributes.md)
