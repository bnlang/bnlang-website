# লাইনলিখুন (println) {#println}

`println` (বাংলা: `লাইনলিখুন`) একটি মান লেখে, তারপর লাইন ভাঙে।

## রূপ {#form}

```
println(value)
```

## উদাহরণ {#example}

```
গঠন Point {
    x: int
    y: int
}

ফাংশন main() {
    ধরি name = "Mina"
    লাইনলিখুন("Hello, {name}!")
    লাইনলিখুন(3.5)
    লাইনলিখুন(Point { x: 1, y: 2 })
}
```

```
Hello, Mina!
3.5
Point { x: 1, y: 2 }
```

## লক্ষ করুন {#notes}

- যেকোনো মান লেখা যায়: লেখা, সংখ্যা, স্ট্রাক্ট, তালিকা।
- `{...}` লেখার ভেতরে একটি মান বসায়।

## আরও দেখুন {#see-also}

- [`print`](print.md)
- [`eprintln`](eprintln.md)
- [সব গ্লোবাল](../globals.md)
