# bnl build {#bnl-build}

`bnl build` একটি প্রোগ্রামকে চালানো যায় এমন ফাইলে কম্পাইল করে।

## রূপ {#form}

```
bnl build [file] [options]
```

## উদাহরণ {#example}

```
bnl build
bnl build --release -o fast.exe
bnl build --target x86_64-linux
```

`hello`-এর ফোল্ডারে প্রথমটি বানায় `hello.exe` (Linux ও macOS-এ: `hello`)।

## লক্ষ করুন {#notes}

- `--release` অপটিমাইজ করে; রানটাইম যাচাই (overflow, bounds) থেকে যায়।
- `--target` আরেকটি সিস্টেম বা মাইক্রোকন্ট্রোলারের জন্য বিল্ড করে; `--emit dll` বা `lib` C-এর জন্য একটি লাইব্রেরি বানায়।
- `-o` আউটপুট ফাইলের নাম দেয়; `--debug` ডিবাগ তথ্য যোগ করে।

## আরও দেখুন {#see-also}

- [`bnl run`](run.md)
- [`bnl check`](check.md)
- [bnl কমান্ড](../tools.md)
