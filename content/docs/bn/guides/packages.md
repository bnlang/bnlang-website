# প্যাকেজ {#packages}

প্যাকেজ (package) হলো `.bnl` ফাইলের একটি ফোল্ডার, যা অন্য প্রোগ্রাম ইমপোর্ট করে; এটি আসে কোনো git রিপোজিটরি অথবা
এই কম্পিউটারের কোনো ফোল্ডার থেকে। এই পাতা প্যাকেজ ব্যবহার করা ও নিজের প্যাকেজ তৈরি করা নিয়ে।

## প্যাকেজ ব্যবহার করা {#using-a-package}

```
bnl add https://github.com/bnlang/websocket        # নতুনতম ভার্সন
bnl add https://github.com/bnlang/rp@0.3           # 0.3.x
bnl add ../shapes                                      # একটি ফোল্ডার
bnl add ws --git https://github.com/bnlang/websocket    # আপনার নিজের দেওয়া নামে
```

নামটি আসে প্যাকেজের নিজের `bnl.toml` থেকে (`[package] name`); তা না থাকলে, URL বা ফোল্ডারের
শেষ অংশ থেকে (`bnl-shapes.git` হয় `shapes`)। এতে `bnl.toml`-এ লেখা হয়:

```toml
[dependencies]
websocket = { git = "https://github.com/bnlang/websocket", version = "0.2" }
shapes = { path = "../shapes" }
```

```
আমদানি websocket.ws         // websocket প্যাকেজের ws.bnl
আমদানি shapes.area { square }
```

- **ভার্সন** হলো রিপোজিটরির git ট্যাগ (`v0.3.1`)। `"0.3"` মানে 0.3.0 থেকে 0.4.0 পর্যন্ত, 0.4.0
  বাদে; `"1.2"` মানে 2.0.0 পর্যন্ত; `"=1.2.3"` মানে শুধু ওইটি।
- **`bnl.lock`** প্রতিটি প্যাকেজের সঠিক ভার্সন, কমিট ও SHA-256 লিখে রাখে। এটি git-এ রাখুন:
  তাহলে প্রতিটি বিল্ড একই ফাইল ব্যবহার করে। `bnl update [name]` অনুমোদিত নতুনতম ভার্সনে যায়।
- `bnl build` যা নেই তা ডাউনলোড করে (সিস্টেমের git দিয়ে, তাই প্রাইভেট রিপোজিটরিও কাজ করে)।
  `bnl fetch` শুধু ডাউনলোড করে; `--offline` কখনো ডাউনলোড করে না; `--locked` থেমে যায় যদি `bnl.lock`
  বদলাতে হয়। ক্যাশ: `%LOCALAPPDATA%\bnl`, `~/.cache/bnl`, `~/Library/Caches/bnl`, অথবা
  `$BNL_HOME`।

## প্যাকেজ তৈরি করা {#making-one}

```
greet/
  bnl.toml            [package] নাম, ভার্সন, বিবরণ; এর নিজের [dependencies]
  hello.bnl           import greet.hello
  format/
    names.bnl         import greet.format.names
  tests.bnl           @test ফাংশন:  bnl test tests.bnl
  examples/
    basic/            প্যাকেজটি ব্যবহার করে এমন একটি প্রোগ্রাম (এর নিজের bnl.toml)
  README.md
  LICENSE
```

```toml
[package]
name = "greet"
version = "0.1.0"
description = "Greetings in English and Bangla"
```

- কোনো `main` লাগে না: প্যাকেজ ইমপোর্ট করা হয়, চালানো হয় না।
- প্যাকেজের ভেতরে `app` হলো প্যাকেজের নিজের ফোল্ডার: `hello.bnl` ইমপোর্ট করে
  `app.format.names`। ব্যবহারকারীরা এটি ইমপোর্ট করেন `greet.format.names` হিসেবে।
- ব্যবহারকারীরা শুধু `public` ডিক্লারেশনগুলো দেখতে পান। সহায়ক অংশগুলো প্রাইভেট রাখুন, যাতে পরে কারও
  কোড না ভেঙে সেগুলো বদলাতে পারেন।
- `public import` একটি নাম সামনে পৌঁছে দেয়: `hello.bnl` `names.Person`-কে নিজের হিসেবে দিতে পারে।

### পরীক্ষা ও উদাহরণ {#tests-and-examples}

```
// tests.bnl
আমদানি app.hello

@পরীক্ষা
ফাংশন saysHello() {
    assert(hello.greet("Mina") == "Hello, Mina")
}
```

```
bnl test tests.bnl
```

একটি উদাহরণ প্যাকেজটিকে পাথ দিয়ে ব্যবহার করে, তাই এটি সবসময় পাশের কোডের সাথেই বিল্ড হয়:

```toml
# examples/basic/bnl.toml
[package]
name = "basic"
version = "0.1.0"

[dependencies]
greet = { path = "../.." }
```

### প্রকাশ করা {#publishing}

1. ফোল্ডারটি একটি git রিপোজিটরিতে পুশ করুন।
2. একটি ভার্সন ট্যাগ করুন: `git tag v0.1.0`, `git push --tags`।
3. ব্যবহারকারীরা চালান `bnl add <url>`: আপনার `bnl.toml`-এর `name`-ই হলো সেই নাম যা তাঁরা ইমপোর্ট করেন।

অন্যরা ব্যবহার শুরু করার পর একটি ট্যাগ আর কখনো সরানো হয় না: কোনো সংশোধন মানে নতুন ভার্সন (`v0.1.1`)। যখন কোনো
পরিবর্তন ব্যবহারকারীদের কোড ভেঙে দিতে পারে, তখন মাঝের সংখ্যাটি বদলান (`0.2.0`)।

## পোর্টেবল করা {#making-it-portable}

যে প্যাকেজ শুধু `core` ও `alloc` ইমপোর্ট করে, তা প্রতিটি টার্গেটে (target) কাজ করে: Windows, Linux, macOS,
WebAssembly ও মাইক্রোকন্ট্রোলার (microcontroller)। দেখুন [foundation.md](foundation.md)।

- নিজে ফাইল বা সকেট খোলার বদলে একটি `Reader` / `Writer` নিন।
- একটি `ErrorKind` সহ `T!` রিটার্ন করুন; খারাপ ইনপুটের জন্য কখনো প্রোগ্রাম থামাবেন না।
- শুধু OS-এর অংশগুলো আলাদা রাখুন (তাদের নিজস্ব একটি ফাইলে, অথবা যা ভিন্ন তার ওপর `@os("windows")` / `@os("none")`),
  যাতে বাকিটা তখনও একটি চিপের জন্য বিল্ড হয়।
- একটি চিপ প্যাকেজ `chips/NAME.chip` যোগ করে: দেখুন [microcontrollers.md](microcontrollers.md)।
- যে প্যাকেজ একটি C লাইব্রেরিকে মোড়ে: দেখুন [ffi.md](ffi.md)।
