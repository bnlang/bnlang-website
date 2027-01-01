# গঠন (struct) {#struct}

`struct` (বাংলা: `গঠন`) নামসহ ফিল্ড আর মেথড নিয়ে একটি টাইপ তৈরি করে।

## রূপ {#form}

```
গঠন Name {
    field: Type
    ...
    ফাংশন method(নিজ) { ... }
}
```

## উদাহরণ {#example}

```
গঠন Point {
    x: i32
    y: i32

    ফাংশন sum(নিজ): i32 {
        ফেরত নিজ.x + নিজ.y
    }
}

ফাংশন main() {
    ধরি p = Point { x: 3, y: 4 }
    লাইনলিখুন(p)
    লাইনলিখুন(p.sum())
}
```

```
Point { x: 3, y: 4 }
7
```

## লক্ষ করুন {#notes}

- একটি মান তৈরি হয় `Name { field: value }` দিয়ে।
- [`public`](public.md) না লিখলে ফিল্ড ও মেথড তাদের ফাইলের ভেতরেই থাকে।

## আরও দেখুন {#see-also}

- [`enum`](enum.md)
- [`self`](self.md)
- [`implement`](implement.md)
- [কি-ওয়ার্ড](../keywords.md)
