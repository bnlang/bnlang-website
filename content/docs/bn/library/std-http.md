# std.http {#stdhttp}

HTTP/1.1: একটি ক্লায়েন্ট (`http://` ও `https://`) ও একটি সার্ভার।

## উদাহরণ {#example}

```
আমদানি std.http
আমদানি std.thread

ফাংশন hello(req: &http.Request): http.Response {
    যদি req.path() == "/" { ফেরত http.Response.plain(200, "hello") }
    ফেরত http.Response.notFound()
}

ফাংশন main(): ! {
    চলক server = http.Server.bind("127.0.0.1:8090")?
    thread.spawn(সরান () => { server.serveThreads(() => http.handlerOf(hello)) অথবা { } })
    ধরি res = http.get("http://127.0.0.1:8090/")?
    লাইনলিখুন("{res.status} {res.text()?}")
}
```

```
200 hello
```

## লক্ষ করুন {#notes}

- একটি সার্ভার হলো রিকোয়েস্ট থেকে রেসপন্সের একটি ফাংশন।
- `serveThreads` প্রতিটি সংযোগের উত্তর তার নিজের থ্রেডে দেয়; `Router` পথ মেলায়।

## আরও দেখুন {#see-also}

- [`std.net`](std-net.md)
- [`std.tls`](std-tls.md)
- [একটি ওয়েব সার্ভার](/learn/web-server/)
- [সব মডিউল](../library.md)
