# অ্যাসিঙ্ক {#async}

একটি `async function` থ্রেড আটকে না রেখে অপেক্ষা করতে পারে, তাই অনেক টাস্ক একটি থ্রেড ভাগ করে নেয়।

## উদাহরণ {#example}

```
আমদানি std.task
আমদানি std.time { Duration }

অসমলয় ফাংশন slowDouble(n: int): int {
    অপেক্ষা task.sleep(Duration.millis(100))
    ফেরত n * 2
}

অসমলয় ফাংশন both(): int {
    ধরি a = অপেক্ষা slowDouble(10)
    ধরি b = অপেক্ষা slowDouble(11)
    ফেরত a + b
}

ফাংশন main() {
    লাইনলিখুন(task.block(both()))
}
```

```
42
```

## লক্ষ করুন {#notes}

- একটি async ফাংশন ডাকলে এখনো কিছু চলে না: এটি একটি `Future[T]` দেয়।
- `await` এটিকে আরেকটি async ফাংশনের ভেতরে চালায়; `task.block` সাধারণ কোড থেকে চালায়।
- `task.spawn` একটি টাস্ক পাশাপাশি চালায়, `task.all` কয়েকটির জন্য অপেক্ষা করে, `task.timeout` একটি সময় পরে ছেড়ে দেয়।
- টাস্কগুলো একটি থ্রেডে পালা করে চলে; কয়েকটি কোরে কাজের জন্য থ্রেড ব্যবহার করুন।

## আরও দেখুন {#see-also}

- [`async`](../keywords/async.md)
- [`await`](../keywords/await.md)
- [থ্রেড](threads.md)
