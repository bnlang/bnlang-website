# প্রয়োগ (implement) {#implement}

`implement` (বাংলা: `প্রয়োগ`) একটি টাইপকে একটি ইন্টারফেসের মেথডগুলো দেয়।

## রূপ {#form}

```
প্রয়োগ Interface জন্য Type {
    ফাংশন method(নিজ): Type { ... }
}
```

## উদাহরণ {#example}

```
ইন্টারফেস Greet {
    ফাংশন hello(নিজ): string
}

গঠন Person {
    name: &str
}

প্রয়োগ Greet জন্য Person {
    ফাংশন hello(নিজ): string {
        ফেরত string.থেকে("Hello, {নিজ.name}!")
    }
}

ফাংশন main() {
    ধরি p = Person { name: "Mina" }
    লাইনলিখুন(p.hello())
}
```

```
Hello, Mina!
```

## লক্ষ করুন {#notes}

- বিল্ট-ইন টাইপেরও ইন্টারফেস থাকতে পারে: `implement Shape for f64`।
- এখানে `for`-এর আলাদা বাংলা বানান: `জন্য`।

## আরও দেখুন {#see-also}

- [`interface`](interface.md)
- [কি-ওয়ার্ড](../keywords.md)
