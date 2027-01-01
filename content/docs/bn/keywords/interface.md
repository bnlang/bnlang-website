# ইন্টারফেস (interface) {#interface}

`interface` (বাংলা: `ইন্টারফেস`) এমন কিছু মেথডের নাম দেয়, যা কয়েকটি টাইপের থাকতে পারে।

## রূপ {#form}

```
ইন্টারফেস Name {
    ফাংশন method(নিজ): Type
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

- একটি টাইপ মেথডগুলো পায় [`implement`](implement.md) দিয়ে।
- একটি ফাংশন ইন্টারফেস থাকা যেকোনো টাইপ নিতে পারে: `function show[T: Greet](x: &T)`।

## আরও দেখুন {#see-also}

- [`implement`](implement.md)
- [`struct`](struct.md)
- [কি-ওয়ার্ড](../keywords.md)
