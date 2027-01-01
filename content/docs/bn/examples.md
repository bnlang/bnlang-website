# উদাহরণ {#examples}

ছোট পূর্ণাঙ্গ প্রোগ্রাম (program)। একটি প্রোগ্রাম কোনো ফাইলে রাখুন, যেমন `main.bnl`, এবং
`bnl run main.bnl` দিয়ে চালান।

## শুভেচ্ছা {#greeting}

একটি নাম জিজ্ঞেস করে এবং তাকে শুভেচ্ছা জানায়।

```
আমদানি std.io

ফাংশন main() {
    লিখুন("Your name: ")
    ধরি name = io.লাইনপড়ুন() অথবা { string.থেকে("friend") }
    লাইনলিখুন("Hello, {name}!")
}
```

`io.readLine()` একটি `string?` দেয়: লাইনটি, অথবা আর পড়ার কিছু না থাকলে `null`।
`or { ... }` তখন ব্যবহারের মানটি (value) দেয়।

## নামতা {#multiplication-table}

```
ফাংশন main() {
    ধরি n = 7
    প্রতি i মধ্যে 1..=10 {
        লাইনলিখুন("{n} x {i} = {n * i}")
    }
}
```

## বাজারের তালিকা {#shopping-list}

একটি স্ট্রাক্ট (struct), সেগুলোর একটি লিস্ট (list), আর একটি মোট।

```
গঠন Item {
    name: &str
    price: int
    count: int

    ফাংশন cost(নিজ): int {
        ফেরত নিজ.price * নিজ.count
    }
}

ফাংশন main() {
    ধরি items: তালিকা[Item] = [
        Item { name: "rice", price: 80, count: 5 },
        Item { name: "lentils", price: 120, count: 2 },
        Item { name: "oil", price: 190, count: 1 },
    ]
    চলক total = 0
    প্রতি item মধ্যে items {
        লাইনলিখুন("{item.name}: {item.cost()}")
        total += item.cost()
    }
    লাইনলিখুন("total: {total}")
}
```

## একটি ফাইলের শব্দ গোনা {#counting-words-in-a-file}

একটি ফাইল (file) পড়ে তার লাইন ও শব্দ গোনে। ফাইলটি না-ও থাকতে পারে, তাই `main` ব্যর্থ হতে পারে
(`: !`), আর `?` ত্রুটিটি (error) উপরে পাঠিয়ে দেয়।

```
আমদানি std.fs

ফাংশন main(): ! {
    ধরি text = fs.ফাইলপড়ুন("notes.txt")?
    চলক lines = 0
    চলক words = 0
    চলক inWord = মিথ্যা
    প্রতি c মধ্যে text.লেখা().chars() {
        যদি c == '\n' { lines += 1 }
        ধরি space = c == ' ' || c == '\n' || c == '\t'
        যদি !space && !inWord { words += 1 }
        inWord = !space
    }
    লাইনলিখুন("{lines} lines, {words} words")
}
```

## একটি ওয়েব সার্ভার {#a-web-server}

<http://127.0.0.1:8080/>-এ আসা প্রতিটি অনুরোধের উত্তর দেয়।

```
আমদানি std.http

ফাংশন hello(req: &http.Request): http.Response {
    যদি req.path() == "/" {
        ফেরত http.Response.plain(200, "Hello from Bnlang")
    }
    ফেরত http.Response.notFound()
}

ফাংশন main(): ! {
    চলক server = http.Server.bind("127.0.0.1:8080")?
    লাইনলিখুন("listening on http://127.0.0.1:8080/")
    server.serve(hello)?
}
```
