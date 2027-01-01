# প্রোগ্রাম ও bnl টুল {#programs-and-the-bnl-tool}

একটি প্রোগ্রাম (program) কীভাবে সাজানো হয় (ফাইল, মডিউল, ইমপোর্ট), আর `bnl` তা দিয়ে কী করে: বিল্ড,
চালানো, পরীক্ষা, ডিবাগ, অন্য সিস্টেম। প্যাকেজ: [packages.md](packages.md); C: [ffi.md](ffi.md)।

## একটি প্রোগ্রাম {#a-program}

সবচেয়ে ছোট প্রোগ্রাম হলো একটি ফাইল, যাতে একটি `main` ফাংশন (function) আছে:

```
ফাংশন main() {
    লাইনলিখুন("Hello")
}
```

```
bnl run hello.bnl              # বিল্ড করে চালায়
bnl build hello.bnl            # hello.exe (Windows) অথবা hello
bnl build --release hello.bnl  # অপটিমাইজ করা
bnl build --release --cpu native hello.bnl  # এই কম্পিউটারের নতুনতম ইনস্ট্রাকশনসহও
bnl build --debug hello.bnl    # ডিবাগ তথ্যসহ, ডিবাগারের জন্য
bnl check hello.bnl            # শুধু ত্রুটি খোঁজে
```

একটি প্রোগ্রাম তার টার্গেটের (target) যেকোনো প্রসেসরের জন্য তৈরি হয় (২০০৩ সাল থেকে ৬৪-বিট x86, যেকোনো ৬৪-বিট ARM)।
`--cpu` একে নতুন কোনো প্রসেসরের জন্য তৈরি করে, যাতে LLVM তার ইনস্ট্রাকশন ব্যবহার করতে পারে (যেমন গণিতের লুপে
AVX2): এই কম্পিউটারের জন্য `native`, অথবা `x86-64-v3` (মোটামুটি ২০১৫ সাল থেকে x86:
AVX2), `znver3`, `cortex-a76`, `apple-m2`-এর মতো কোনো নাম (অন্য কোনো নাম দিলে bnl তার জানা নামগুলো দেখায়)। এমন প্রোগ্রাম
পুরোনো প্রসেসরে চালু নাও হতে পারে।

`--debug` ডিবাগারের যা দরকার তা যোগ করে: ব্রেকপয়েন্ট, ধাপে ধাপে চালানো, কল স্ট্যাক, আর
ভেরিয়েবল (variable) ও প্যারামিটারের মান (value) (স্ট্রাক্ট (struct) তার ফিল্ডসহ, এনাম (enum) `Square(side: 2.5)`-এর মতো, `T?`
মান হিসেবে অথবা `null`, `string` তার লেখা হিসেবে, `List` ও `Map` তাদের আইটেম হিসেবে)। প্রোগ্রাম আগের মতোই
চলে, একই গতিতে ও একই মেমরিতে। লাইব্রেরির কোনো ফাংশনে ঢুকলে তার সোর্স দেখা যায় (bnl
ব্যবহৃত লাইব্রেরি ফাইলগুলো তার ক্যাশ ফোল্ডারে লিখে রাখে)। Windows-এ তখন প্যানিক কোথা থেকে কল হয়েছিল তাও
দেখায়:

```
panic: index out of bounds at main.bnl:6:12
  in itemAt (main.bnl:6)
  called from total (main.bnl:11)
  called from main (main.bnl:26)
```

ডিবাগ তথ্য Windows-এ প্রোগ্রামের পাশে একটি ফাইলে থাকে (`hello.pdb`), macOS-এ `hello.o`-তে, আর
Linux-এ প্রোগ্রামের ভেতরেই। VS Code-এ Bnlang এক্সটেনশন থাকলে F5 চাপলে `--debug` দিয়ে বিল্ড করে
ডিবাগার চালু হয়।

চেকের বাইরের কোনো ক্র্যাশ (স্ট্যাক ফুরিয়ে যাওয়া, অথবা `unsafe` কোডে বা কোনো C
লাইব্রেরিতে ভুল অ্যাড্রেস) Windows ও Linux-এ প্রোগ্রামকে প্যানিকের মতোই থামায়: যা প্রিন্ট হয়েছিল তা তখনও
লেখা হয়, তারপর `panic: stack overflow (...)` অথবা `panic: invalid memory access (...)`, এক্সিট কোড
১০১। প্রতিটি থ্রেডের (thread) স্ট্যাকের শেষে একটি গার্ড থাকে, আর বড় লোকাল থাকা ফাংশন তার স্ট্যাক
পেজ ধরে ধরে ছুঁয়ে যায়, তাই স্ট্যাক ফুরিয়ে যাওয়া সবসময় ধরা পড়ে। x86-64 ও ARM64-এ Linux প্রোগ্রাম
প্রতিবার আলাদা অ্যাড্রেসে লোড হয় (PIE), এতে মেমরির বাগ কাজে লাগিয়ে আক্রমণ করা কঠিন হয়।

`main` কোনো প্যারামিটার নেয় না। এটি কিছুই রিটার্ন করে না, অথবা একটি `i32` (প্রোগ্রামের এক্সিট কোড), `!` অথবা
`i32!` (যদি ব্যর্থ হতে পারে: ত্রুটি (error) প্রিন্ট হয় এবং এক্সিট কোড হয় ১)।

## ফোল্ডারে একটি প্রোগ্রাম {#a-program-in-a-folder}

`bnl new` একটি প্রোগ্রামের জন্য একটি ফোল্ডার (folder) তৈরি করে:

```
bnl new hello
```

```
hello/
  bnl.toml       প্রোগ্রামের নাম, ভার্সন ও ডিপেন্ডেন্সি
  main.bnl       যেখান থেকে শুরু হয়
  .gitignore
```

ফোল্ডারের ভেতরে `bnl run`, `bnl build` ও `bnl test`-এর কোনো ফাইলের নাম লাগে না: এরা
`main.bnl` ব্যবহার করে।

বড় প্রোগ্রাম `main.bnl`-এর পাশে আরও ফাইলে ভাগ হয়, আর সেগুলোর দলের জন্য ফোল্ডার থাকে:

```
shop/
  bnl.toml
  main.bnl
  cart.bnl              import app.cart
  prices.bnl            import app.prices
  store/
    stock.bnl           import app.store.stock
    orders.bnl          import app.store.orders
```

## মডিউল {#modules}

প্রতিটি `.bnl` ফাইল একটি মডিউল (module)। `app` হলো মূল ফাইলের ফোল্ডার: `import app.cart` হলো
তার পাশের `cart.bnl`, আর এরপর প্রতিটি `.` একটি ফোল্ডার (`app.store.stock` হলো
`store/stock.bnl`)। `bnl` কোন ফোল্ডার থেকে চালানো হলো তাতে কিছু যায় আসে না।

```
আমদানি app.cart                        // এরপর: cart.Cart, cart.total(...)
আমদানি app.cart { Cart, total }        // অথবা সরাসরি নামগুলো: Cart, total(...)
আমদানি app.cart { Cart যেমন Basket }     // আপনার নিজের দেওয়া একটি নাম
আমদানি app.store.stock
আমদানি "./tools/format.bnl" যেমন fmt     // পাথ দিয়ে একটি ফাইল, এই ফাইলের সাপেক্ষে
```

প্রতিটি ইমপোর্ট একটি মডিউলের নাম দেয়; "সবকিছু" ইমপোর্ট করার কোনো ব্যবস্থা নেই। একটি ফাইল অন্য
ফাইল থেকে কী ব্যবহার করে তা সবসময় তার শুরুতেই দেখা যায়।

## পাবলিক ও প্রাইভেট {#public-and-private}

একটি ফাইলের সবকিছু সেই ফাইলের প্রাইভেট, যদি না তা `public` চিহ্নিত করা হয়:

```
// cart.bnl
প্রকাশ্য গঠন Cart {
    প্রকাশ্য items: List[Item]     // অন্য ফাইল এটি পড়তে ও বদলাতে পারে
    count: u32                   // শুধু এই ফাইল

    প্রকাশ্য ফাংশন new(): Cart { ... }
    ফাংশন recount(পরিবর্তনশীল নিজ) { ... }        // শুধু এই ফাইল
}

প্রকাশ্য ফাংশন total(c: &Cart): u32 { ... }
প্রকাশ্য ধ্রুবক MAX_ITEMS = 100
প্রকাশ্য প্রকার Prices = Map[string, u32]
```

`public import` একটি নাম সামনে পৌঁছে দেয়: যে ফাইল এই ফাইলকে ইমপোর্ট করে, সেও নামটি পায়।

## লাইব্রেরি {#the-library}

লাইব্রেরি (library) `bnl`-এরই অংশ (কিছু ইনস্টল করতে হয় না)। এর তিনটি অংশ:

| অংশ | | উদাহরণ |
|---|---|---|
| `core` | সব জায়গায় চলে, মাইক্রোকন্ট্রোলারেও | `core.text`, `core.math`, `core.json`, `core.crypto.sha256` |
| `alloc` | হিপ থেকে মেমরি লাগে | `alloc.list`, `alloc.map`, `alloc.string`, `alloc.box` |
| `std` | অপারেটিং সিস্টেম লাগে | `std.fs`, `std.net`, `std.http`, `std.process`, `std.time` |

```
আমদানি std.fs
আমদানি alloc.list { তালিকা }
আমদানি core.text
```

প্রিলিউড (`print`, `println`, `string`, `Error`, ...) ইমপোর্ট ছাড়াই প্রতিটি প্রোগ্রামে থাকে:
দেখুন [builtins.md](builtins.md)। স্তরগুলো কীভাবে মেলে: [foundation.md](foundation.md)।

## প্রোগ্রামের বিবরণ (bnl.toml) {#program-details-bnltoml}

```
[package]
name = "shop"
version = "1.2.0"
description = "A small shop"
company = "My Company"
copyright = "Copyright (C) 2026 My Company"
icon = "assets/shop.ico"        # Windows: প্রোগ্রামের আইকন
```

Windows-এ এগুলো প্রোগ্রামের ফাইলের প্রপার্টিজে যায়।

## পরীক্ষা {#tests}

`@test` চিহ্নিত একটি ফাংশন হলো একটি পরীক্ষা (test)। `bnl test` প্রোগ্রামের প্রতিটি পরীক্ষা চালায়:

```
ফাংশন add(a: i32, b: i32): i32 { ফেরত a + b }

@পরীক্ষা
ফাংশন addsNumbers() {
    assert(add(2, 3) == 5)
    assert(add(-1, 1) == 0)
}

@পরীক্ষা
ফাংশন readsConfig(): ! {          // একটি পরীক্ষা ত্রুটি দিয়েও ব্যর্থ হতে পারে
    ধরি text = fs.readFile("config.txt")?
    assert(text.len() > 0)
}
```

```
bnl test                  # সব পরীক্ষা
bnl test --release        # অপটিমাইজ করা
```

কোনো প্যানিক বা ত্রুটি ছাড়া রিটার্ন করলে পরীক্ষা পাস করে। `assert` পরীক্ষা থামিয়ে দেয় এবং বলে দেয়
কোথায় ও কী ব্যর্থ হয়েছে।

## অন্য সিস্টেম {#other-systems}

একই সোর্স `--target` দিয়ে অন্য সিস্টেমের জন্য বিল্ড হয়:

```
bnl build --target x86_64-linux main.bnl
bnl build --target arm64-linux main.bnl     # ৬৪-বিট ARM Linux: Raspberry Pi 4/5, ARM সার্ভার
bnl build --target arm64-macos main.bnl
bnl build --target thumbv7em-none --flash 0x08000000:512K --ram 0x20000000:128K blinky.bnl
bnl build --target rp2040 blink.bnl         # blink.uf2, Raspberry Pi Pico-র জন্য (rp প্যাকেজের চিপ)
```

কোনো ডিক্লারেশনের আগে `@os("windows")`, `@arch("x86_64")` ও `@chip("rp2040")` সেটিকে একটি সিস্টেমেই সীমিত রাখে
([syntax.md](syntax.md#attributes))।

একটি Linux প্রোগ্রাম যে কম্পিউটারে চলে সেখানে কিছুই ইনস্টল করা লাগে না (কোনো C লাইব্রেরিও না, যদি না সে
কোনোটি লিংক করে)। `qemu-aarch64` ইনস্টল থাকলে `bnl run` ও `bnl test` একটি `arm64-linux` প্রোগ্রামকে x86-64 Linux কম্পিউটারে
QEMU-র ইউজার মোড দিয়ে চালায় (`sudo apt install qemu-user`; C লাইব্রেরি লিংক করা প্রোগ্রামের জন্য
`libc6-arm64-cross`-ও)।

## কমান্ডগুলো {#the-commands}

| কমান্ড | |
|---|---|
| `bnl new NAME` | `bnl.toml`, `main.bnl` (একটি পরীক্ষাসহ), `.gitignore` নিয়ে একটি ফোল্ডার |
| `bnl run [file] [-- args]` | বিল্ড করে চালায় (ফাইল না দিলে: `main.bnl`) |
| `bnl build [file]` | বিল্ড: `-o PATH`, `--release`, `--debug`, `--target`, `--cpu`, `--emit` |
| `bnl test [name]` | `@test` ফাংশনগুলো, প্রতিটি নিজস্ব প্রসেসে |
| `bnl check [file]` | শুধু ত্রুটি, কোনো কোড নয় (`--message-format=json`: প্রতিটি বার্তার জন্য JSON-এর এক লাইন, এডিটরের জন্য; `--stdin-file F`: ফাইল F-এর লেখা আসে স্ট্যান্ডার্ড ইনপুট থেকে, অর্থাৎ এডিটরের সেভ না করা লেখা) |
| `bnl add URL[@version]`, `bnl add FOLDER` | একটি প্যাকেজ ব্যবহার করুন ([packages.md](packages.md)) |
| `bnl update [name]`, `bnl fetch` | নতুন ভার্সন; শুধু ডাউনলোড |
| `bnl bind header.h` | একটি C হেডার থেকে Bnlang ডিক্লারেশন ([ffi.md](ffi.md)) |
| `bnl fmt [files]` | কোডকে প্রচলিত নিয়মে সাজায় (ইন্ডেন্টেশন, স্পেস, ফাঁকা লাইন); একটি ফাইল প্রিন্ট করে, `--write` ফাইলগুলো বদলে দেয়, `--check` যেগুলো সাজানো নয় সেগুলোর তালিকা দেয় (এক্সিট কোড ১, CI-এর জন্য)। প্রতিটি লাইন একটি লাইনই থাকে, কমেন্ট থেকে যায়, আর সিনট্যাক্স ত্রুটি থাকা ফাইলে হাত দেওয়া হয় না |
| `bnl translate --to bn [files]` | কি-ওয়ার্ড (keyword) ও লাইব্রেরির নামগুলো বাংলায় (`--to en`: ইংরেজিতে); প্রিন্ট করে, `--write` ফাইলগুলো বদলে দেয় ([keywords.md](keywords.md#translating-a-file)) |
| `bnl tokens`, `bnl ast` | টোকেনগুলো, সিনট্যাক্স ট্রি (টুল ও কম্পাইলারের কাজের জন্য) |

`--emit` নেয় `exe` (ডিফল্ট), `obj`, `asm`, `llvm-ir`, `dll`, `lib`। `bnl --help` প্রতিটি
অপশনের তালিকা দেয়।

টার্গেটগুলো: `x86_64-windows`, `x86-windows`, `x86_64-linux`, `x86-linux`, `arm64-linux`,
`arm64-macos`, `x86_64-macos`, `wasm32-wasi` ([webassembly.md](webassembly.md)), এবং
প্যাকেজ থেকে আসা মাইক্রোকন্ট্রোলার (microcontroller) পরিবার ও চিপগুলো ([microcontrollers.md](microcontrollers.md))।
