# core.x509 {#corex509}

X.509 সার্টিফিকেট: পড়া, আর বিশ্বস্ত root-এর সঙ্গে যাচাই করা।

## উদাহরণ {#example}

```
আমদানি std.certs

ফাংশন main() {
    ধরি roots = certs.builtIn()
    লাইনলিখুন(roots.len() > 100)
}
```

```
true
```

## লক্ষ করুন {#notes}

- `std.certs` root-এর তালিকা দেয়: সিস্টেমের (`roots()`) অথবা Bnlang-এর ভেতরেরগুলো (`builtIn()`)।
- `x509.verify` নাম, তারিখ ও root পর্যন্ত স্বাক্ষর যাচাই করে।
- বাতিল হওয়া সার্টিফিকেট (OCSP, CRL) যাচাই হয় না।

## আরও দেখুন {#see-also}

- [`core.tls`](core-tls.md)
- [`std.tls`](std-tls.md)
- [সব মডিউল](../library.md)
