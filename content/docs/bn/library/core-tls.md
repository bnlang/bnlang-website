# core.tls {#coretls}

TLS 1.3, ক্লায়েন্ট ও সার্ভার, নিজের ইনপুট-আউটপুট ছাড়া: যে বাইট এসেছে তা নেয়, আর পাঠানোর বাইট দেয়।

## উদাহরণ {#example}

এটি কীভাবে ব্যবহার হয়, মডিউলের নিজের বিবরণ থেকে:

```
চলক c = Connection.new("example.com", &alpn, সত্য, now, randomBytes)?
send(c.takeOutput())                         // the ClientHello
যতক্ষণ !c.isConnected() {
    c.receive(bytesFromServer, &roots)?    // checks the certificate, the handshake
    send(c.takeOutput())
}
c.write("GET / HTTP/1.1 ...".bytes())?    // encrypted into the output
```

## লক্ষ করুন {#notes}

- তাই এটি যেকোনো মাধ্যমে চলে, অপারেটিং সিস্টেম থাকুক বা না থাকুক।
- বেশিরভাগ প্রোগ্রাম `std.tls` বা `std.http` ব্যবহার করে, যা এটিকে TCP-তে বসায়।

## আরও দেখুন {#see-also}

- [`std.tls`](std-tls.md)
- [`core.x509`](core-x509.md)
- [সব মডিউল](../library.md)
