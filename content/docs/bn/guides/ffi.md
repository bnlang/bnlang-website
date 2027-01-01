# C ও অন্যান্য ভাষা {#c-and-other-languages}

Bnlang C-কে ডাকে, আর C (বা যেকোনো ভাষা যা C-কে ডাকতে পারে) Bnlang-কে ডাকে। দুটোই প্রতিটি সিস্টেমের জন্য C-এর নিয়ম
মানে, তাই C-এর জন্য লেখা লাইব্রেরি (library) যেমন আছে তেমনই কাজ করে।

## C ডাকা {#calling-c}

```
@বিন্যাস("C")                                    // C যেভাবে স্ট্রাক্ট সাজায় সেভাবেই সাজানো
গঠন Point { x: f64, y: f64 }

@লিংক("geo")                                  // geo.dll / libgeo.so / libgeo.dylib
বাহ্যিক "C" ফাংশন geo_area(a: Point, b: Point): f64

ফাংশন main() {
    ধরি a = অনিরাপদ { geo_area(Point { x: 0.0, y: 0.0 }, Point { x: 2.0, y: 3.0 }) }
    লাইনলিখুন("{a}")
}
```

- যা পার হয়: পূর্ণসংখ্যা, ফ্লোট, `bool`, র পয়েন্টার (pointer) (`*const T`, `*mut T`),
  `extern "C" function(...)` ঠিকানা, আর `@repr("C")` স্ট্রাক্ট (struct) (মান (value) হিসেবেও)।
- লেখা আর লিস্ট (list) যায় একটি ঠিকানা আর একটি দৈর্ঘ্য হিসেবে (`list.items().ptr()`, `list.len()`)। C-এর লেখা
  একটি শূন্য বাইটে শেষ হতে হয়: সেটি যোগ করুন।
- C ডাকা `unsafe`: C মেমরি (memory) নিয়ে কী করে তা Bnlang যাচাই করতে পারে না।
- `--link file` আরও একটি ফাইল লিংক করে (একটি `.lib`, `.a`, `.o`; macOS: একটি `.tbd`)।

### C-এর ফিরতি ডাক {#c-calling-back}

```
বাহ্যিক "C" ফাংশন onEach(p: *ধ্রুবক Point, i: i32): bool { ... }   // C এটিকে ডাকতে পারে
ধরি f: বাহ্যিক "C" ফাংশন(*ধ্রুবক Point, i32): bool = onEach        // এর ঠিকানা, C-এর জন্য
```

## bnl bind: একটি হেডার থেকে বাইন্ডিং {#bnl-bind-a-binding-from-a-header}

```
bnl bind sqlite3.h --link sqlite3                     # sqlite3.bnl
bnl bind -I include include/lib.h --link lib -o lib.bnl
```

- ফাংশনগুলো (function) হয় `extern "C"` ঘোষণা, স্ট্রাক্টগুলো `@repr("C")` স্ট্রাক্ট, এনাম (enum) আর
  `#define` সংখ্যা ও লেখাগুলো ধ্রুবক; typedef-গুলো তাদের টাইপে (type) পরিণত হয়।
- Bnlang যা প্রকাশ করতে পারে না তা বাদ দেওয়া হয়, কারণসহ ফাইলের শেষে লেখা থাকে: ভ্যারিয়াডিক
  ফাংশন (`printf`), বিট ফিল্ড, `long double`, মান হিসেবে প্যাকড স্ট্রাক্ট।
- একটি বাইন্ডিং একটি টার্গেটের (target) জন্য (`--target`): C-এর `long` Windows-এ ৩২ বিট আর
  Linux ও macOS-এ ৬৪।

## একটি C লাইব্রেরিকে প্যাকেজ হিসেবে মোড়ানো {#wrapping-a-c-library-as-a-package}

বাইন্ডিং কাঁচা: পয়েন্টার, `unsafe`, C-এর ত্রুটি (error) কোড। একটি ভালো প্যাকেজ (package) এটিকে প্রাইভেট রাখে
আর ওপরে একটি নিরাপদ API দেয়:

```
// lite.bnl, একটি প্যাকেজ "sqlite"-এ
আমদানি app.c                               // extern "C" ঘোষণাগুলো, public নয়

প্রকাশ্য গঠন Database {
    handle: *পরিবর্তনশীল u8

    প্রকাশ্য ফাংশন open(path: &str): Database! {
        চলক name: List[u8] = List.new()
        name.pushAll(path.bytes())
        name.push(0)                       // C-এর লেখা একটি শূন্য বাইটে শেষ হয়
        চলক handle = 0 যেমন *পরিবর্তনশীল u8
        ধরি code = অনিরাপদ { c.sqlite3_open_v2(name.items().ptr(), &পরিবর্তনশীল handle যেমন *পরিবর্তনশীল *পরিবর্তনশীল u8, 6, 0 যেমন *ধ্রুবক u8) }
        যদি code != 0 { ফেরত error("sqlite: cannot open {path} ({code})") }
        ফেরত Database { handle: handle }
    }

    ফাংশন drop(পরিবর্তনশীল নিজ) {              // এটি চলে গেলে বন্ধ হয়
        অনিরাপদ { ধরি _ = c.sqlite3_close_v2(নিজ.handle) }
    }
}
```

- ত্রুটি কোডগুলোকে একটি বার্তাসহ `T!`-এ পরিণত করুন।
- `drop`-এ বন্ধ ও মুক্ত করুন, যাতে ব্যবহারকারীদের কখনো লিক না হয়।
- C-এর লেখা বাইরে দেওয়ার আগে `string`-এ কপি করুন; C-এর পয়েন্টার কখনো বাইরে দেবেন না।
- `@os` দিয়ে প্রতিটি সিস্টেমের জন্য লাইব্রেরি বেছে নিন: `sqlite` প্যাকেজ Windows-এ `winsqlite3`,
  Linux-এ `libsqlite3.so.0` আর macOS-এ `/usr/lib/libsqlite3.dylib` লিংক করে।

## অন্যান্য ভাষার জন্য Bnlang {#bnlang-for-other-languages}

```
@রপ্তানি("shape_area")                         // shape_area নামের একটি C ফাংশন
ফাংশন area(a: Point, b: Point): f64 { ... }
```

```
bnl build --emit dll mylib.bnl    # mylib.dll (+ mylib.dll.lib) / libmylib.so / libmylib.dylib, আর mylib.h
bnl build --emit lib mylib.bnl    # স্ট্যাটিক: mylib.lib / libmylib.a, আর mylib.h
```

- কেবল `@export` ফাংশনগুলোই বাইরে থেকে দেখা যায়; `mylib.h` C-এর জন্য এগুলো ঘোষণা করে।
- একটি লাইব্রেরির কোনো `main` বা C রানটাইম লাগে না।
- যে ভাষা C লাইব্রেরি লোড করতে পারে সেটিই এটি ব্যবহার করতে পারে।
