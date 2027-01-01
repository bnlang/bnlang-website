# ওয়েব ডেভেলপমেন্ট {#web-development}

ওয়েব সার্ভার ও API তৈরি করুন, অন্য সার্ভিস কল করুন, আর ডেটাবেস নিয়ে কাজ করুন।

## যা পাবেন {#what-you-get}

- `std.http`-এ আছে একটি HTTP ক্লায়েন্ট ও সার্ভার: `https://`-এর জন্য TLS, রাউটার, মিডলওয়্যার,
  স্ট্রিম করা বডি ও সার্ভার-সেন্ট ইভেন্টসহ।
- WebSocket, PostgreSQL, MySQL, SQLite ও MongoDB-র জন্য প্যাকেজ (package)।
- async কোড সিস্টেমের সবচেয়ে দ্রুত পদ্ধতিতে অপেক্ষা করে (epoll, kqueue, I/O completion ports), তাই
  একটি প্রোগ্রাম হাজার হাজার সংযোগ ধরে রাখতে পারে। থ্রেডও কাজ করে।

## চালিয়ে দেখুন {#try-it}

```bnl
// একটি ওয়েব সার্ভার: প্রতিটি সংযোগের জন্য একটি থ্রেড
আমদানি std.http

ফাংশন hello(req: &http.Request): http.Response {
    যদি req.path() == "/" {
        ফেরত http.Response.plain(200, "Hello from Bnlang!")
    }
    ফেরত http.Response.notFound()
}

ফাংশন main(): ! {
    চলক server = http.Server.bind("127.0.0.1:8080")?
    লাইনলিখুন("Listening on http://127.0.0.1:8080")
    server.serveThreads(() => http.handlerOf(hello))?
}
```

## আরও পড়ুন {#read-more}

- [প্যাকেজ](/packages/): ডেটাবেস, WebSocket এবং আরও।
- [প্রোগ্রামে প্রোগ্রামে যোগাযোগ](/docs/guides/ipc/)
