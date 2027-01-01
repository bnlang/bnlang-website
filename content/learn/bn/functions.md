# ফাংশন {#functions}

ফাংশন (function) একটি কাজের অংশকে একটি নাম দেয়, যাতে আবার ব্যবহার করা যায়। এটি **প্যারামিটার** নেয় আর একটি **ফল** ফেরত দিতে পারে।

## প্যারামিটার {#parameters}

প্রতিটি প্যারামিটারের একটি নাম ও একটি টাইপ থাকে।

```
ফাংশন greet(name: &str) {
    লাইনলিখুন("Hello, {name}!")
}

ফাংশন main() {
    greet("Mina")
    greet("Raju")
}
```

```
Hello, Mina!
Hello, Raju!
```

## একটি ফল {#a-result}

ফলের টাইপ `:`-এর পরে লেখা হয়; `return` সেটি ফেরত দেয়।

```
ফাংশন area(width: f64, height: f64): f64 {
    ফেরত width * height
}

ফাংশন main() {
    ধরি room = area(4.0, 3.5)
    লাইনলিখুন("The room is {room} square metres")
}
```

```
The room is 14.0 square metres
```

## ফাংশনের ভেতরে ফাংশন {#functions-using-functions}

ছোট ফাংশন দিয়ে বড় ফাংশন তৈরি হয়।

```
ফাংশন isEven(n: int): bool {
    ফেরত n % 2 == 0
}

ফাংশন countEven(limit: int): int {
    চলক count = 0
    প্রতি n মধ্যে 1..=limit {
        যদি isEven(n) { count += 1 }
    }
    ফেরত count
}

ফাংশন main() {
    লাইনলিখুন(countEven(10))
}
```

```
5
```

## অনুশীলনী {#exercises}

1. দুটি সংখ্যার বড়টি দেয় এমন `max(a, b)` লিখুন।
2. `celsius(f: f64): f64` লিখুন আর ১০০ °F সেলসিয়াসে প্রিন্ট করুন।
3. `isPrime(n)` লিখুন আর ৩০-এর নিচের মৌলিক সংখ্যাগুলো প্রিন্ট করুন।

এরপর: লিস্ট ও ম্যাপ, যাতে অনেক মান একসঙ্গে রাখা যায়।
