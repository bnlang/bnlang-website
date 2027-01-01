# core.bytes {#corebytes}

বাইট: big- ও little-endian ক্রমে সংখ্যা, তুলনা, আর `Buffer`।

## উদাহরণ {#example}

```
আমদানি core.bytes

ফাংশন main() {
    চলক header: তালিকা[u8] = []
    bytes.pushU16Be(&পরিবর্তনশীল header, 443)
    লাইনলিখুন(header)
    লাইনলিখুন(bytes.u16Be(header.উপাদান(), 0))
}
```

```
[1, 187]
443
```

## লক্ষ করুন {#notes}

- `Be` (বড় বাইট আগে) নেটওয়ার্ক প্রোটোকলের ক্রম; `Le` বেশিরভাগ ফাইল ফরম্যাটের।
- `Buffer` হলো মেমরিতে থাকা বাইট, যা একটি Reader ও একটি Writer।

## আরও দেখুন {#see-also}

- [`core.io`](core-io.md)
- [সব মডিউল](../library.md)
