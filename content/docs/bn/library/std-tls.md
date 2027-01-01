# std.tls {#stdtls}

TCP-র ওপর TLS: একটি এনক্রিপ্ট করা, যাচাই করা সংযোগ, যেমন `https://` ব্যবহার করে।

## উদাহরণ {#example}

```
আমদানি core.io { writeText }
আমদানি std.tls

ফাংশন main(): ! {
    ধরি config = tls.Config.new()
    চলক s = tls.connect("example.com:443", &config)?
    writeText(&পরিবর্তনশীল s, "HEAD / HTTP/1.1\r\nHost: example.com\r\nConnection: close\r\n\r\n")?
    s.close()
}
```

এটি example.com-এ সংযোগ করে, তাই নেটওয়ার্ক লাগে; এটি কিছু প্রিন্ট করে না।

## লক্ষ করুন {#notes}

- একটি `Config` বানিয়ে অনেক সংযোগে ব্যবহার করুন: সিস্টেমের root পড়তে কয়েক মিলিসেকেন্ড লাগে।
- `tls.ServerConfig.load` ও `tls.accept` দিয়ে সার্ভার হয়।

## আরও দেখুন {#see-also}

- [`core.tls`](core-tls.md)
- [`std.http`](std-http.md)
- [সব মডিউল](../library.md)
