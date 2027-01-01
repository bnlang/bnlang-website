# @os {#os}

`@os` (বাংলা: `@ওএস`) একটি ঘোষণা শুধু একটি অপারেটিং সিস্টেমের জন্য কম্পাইল করে।

## রূপ {#form}

```
@ওএস("windows")
```

## উদাহরণ {#example}

```
@ওএস("windows")
ফাংশন systemName(): &str {
    ফেরত "Windows"
}

@ওএস("!windows")
ফাংশন systemName(): &str {
    ফেরত "not Windows"
}

ফাংশন main() {
    লাইনলিখুন(systemName())
}
```

Windows-এ:

```
Windows
```

## লক্ষ করুন {#notes}

- সিস্টেমগুলো: `windows`, `linux`, `macos`, `wasi`, আর `none` (মাইক্রোকন্ট্রোলার)।
- `!` মানে বাকি সব সিস্টেম: `@os("!windows")`।
- কয়েকটি অ্যাট্রিবিউট থাকলে সবগুলো মিলতে হবে: `@os("macos")` ও `@arch("arm64")`।

## আরও দেখুন {#see-also}

- [`@arch`](arch.md)
- [`@chip`](chip.md)
- [সব অ্যাট্রিবিউট](../attributes.md)
