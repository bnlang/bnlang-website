# core.encoding {#coreencoding}

বাইটকে লেখায় আর ফেরত: hex ও base64।

## উদাহরণ {#example}

```
আমদানি core.encoding

ফাংশন main(): ! {
    ধরি hex = encoding.toHex("Hi".bytes())
    লাইনলিখুন(hex)
    লাইনলিখুন(encoding.fromHex(hex.লেখা())?)
    লাইনলিখুন(encoding.toBase64("Hello".bytes()))
}
```

```
4869
[72, 105]
SGVsbG8=
```

## লক্ষ করুন {#notes}

- base64-এর URL রূপে `-` ও `_` থাকে, `=` থাকে না।
- এনকোডিং নয় এমন লেখা ডিকোড করলে `ErrorKind.InvalidData` দিয়ে ব্যর্থ হয়।

## আরও দেখুন {#see-also}

- [সব মডিউল](../library.md)
