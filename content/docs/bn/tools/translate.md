# bnl translate {#bnl-translate}

`bnl translate` কোডের কি-ওয়ার্ড ও লাইব্রেরির নামগুলো বাংলা বা ইংরেজিতে বদলায়।

## রূপ {#form}

```
bnl translate --to bn|en [files or folders]
```

## উদাহরণ {#example}

```text
function add(a: i32, b: i32): i32 {
    return a + b
}

function main() {
    println(add(2, 3))
}
```

```
bnl translate --to bn main.bnl
```

```text
ফাংশন add(a: i32, b: i32): i32 {
    ফেরত a + b
}

ফাংশন main() {
    লাইনলিখুন(add(2, 3))
}
```

## লক্ষ করুন {#notes}

- এটি একটি ফাইল প্রিন্ট করে; `--write` ফাইলগুলো বদলায়।
- আপনার নিজের নাম যেমন আছে তেমন থাকে, লেখা ও মন্তব্যও।
- দুটি রূপ একই প্রোগ্রাম: একটি ফাইলে দুটি মেশানোও যায়।

## আরও দেখুন {#see-also}

- [`bnl fmt`](fmt.md)
- [কি-ওয়ার্ড](../keywords.md)
- [bnl কমান্ড](../tools.md)
