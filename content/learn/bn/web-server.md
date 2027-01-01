# একটি ওয়েব সার্ভার {#a-web-server}

`std.http`-এ একটি ওয়েব সার্ভার আছে: একটি ফাংশন যা একটি রিকোয়েস্ট নেয় আর একটি রেসপন্স দেয়।

## সার্ভার থেকে হ্যালো {#hello-from-the-server}

`serveThreads` প্রতিটি সংযোগের উত্তর তার নিজের থ্রেডে দেয়।

```
// A web server: one thread per connection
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

এটি চালান, তারপর ব্রাউজারে http://127.0.0.1:8080 খুলুন, অথবা:

```
curl http://127.0.0.1:8080/
```

```
Hello from Bnlang!
```

## অনুশীলনী {#exercises}

1. `/time`-এ একটি পাতা যোগ করুন যা বর্তমান সময় দিয়ে উত্তর দেয় (std.time)।
2. `/hello/Mina`-এর উত্তর দিন `Hello, Mina!` দিয়ে।

এরপর: একটি মাইক্রোকন্ট্রোলার।
