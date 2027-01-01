# std.net {#stdnet}

নেটওয়ার্কিং: TCP, UDP, লোকাল সকেট ও নাম খোঁজা।

## উদাহরণ {#example}

```
আমদানি core.io { BufferedReader, writeText }
আমদানি std.net { TcpListener, TcpStream }
আমদানি std.thread

ফাংশন serveOne(server: &পরিবর্তনশীল TcpListener): ! {
    চলক client = server.accept()?
    writeText(&পরিবর্তনশীল client, "hello over TCP\n")?
}

ফাংশন main(): ! {
    চলক server = TcpListener.bind("127.0.0.1:0")?
    ধরি address = server.localAddress()?
    ধরি t = thread.spawn(সরান () => { serveOne(&পরিবর্তনশীল server) অথবা { } })
    ধরি conn = TcpStream.connect("{address}")?
    চলক reply = BufferedReader.new(conn)
    চলক line = string.নতুন()
    যদি reply.readLine(&পরিবর্তনশীল line)? { লাইনলিখুন(line) }
    t.join()
}
```

```
hello over TCP
```

## লক্ষ করুন {#notes}

- ঠিকানা হলো `host:port`: `example.com:443`, `[::1]:8080`; পোর্ট ০ একটি খালি পোর্ট নেয়।
- সংযোগগুলো `core.io`-এর Reader ও Writer।

## আরও দেখুন {#see-also}

- [`std.http`](std-http.md)
- [`core.io`](core-io.md)
- [সব মডিউল](../library.md)
