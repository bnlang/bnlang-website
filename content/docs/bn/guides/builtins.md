# বিল্ট-ইন (Built-ins) {#built-ins}

প্রতিটি প্রোগ্রামে যা নিজে না লিখেই পাওয়া যায়: টাইপগুলো, প্রেলিউড (prelude; কোনো `import` লাগে না),
বিল্ট-ইন ইন্টারফেস (interface) ও মেথড (method), এবং ইমপোর্ট করার মতো লাইব্রেরি মডিউলগুলো।

## টাইপ {#types}

| টাইপ | | আকার |
|---|---|---|
| `i8` `i16` `i32` `i64` `i128` | চিহ্নসহ পূর্ণসংখ্যা | ৮ থেকে ১২৮ বিট |
| `u8` `u16` `u32` `u64` `u128` | ০ থেকে শুরু পূর্ণসংখ্যা | ৮ থেকে ১২৮ বিট |
| `isize` `usize` | একটি ঠিকানার সমান আকারের পূর্ণসংখ্যা: অবস্থান, দৈর্ঘ্য | ৬৪-বিট সিস্টেমে ৬৪ বিট, ৩২-বিটে ৩২ |
| `f32` `f64` | দশমিক সংখ্যা (floating point) | ৩২, ৬৪ বিট |
| `bool` | `true` অথবা `false` | ১ বাইট |
| `char` | একটি Unicode অক্ষর: `'a'`, `'ক'` | ৩২ বিট |
| `str` | লেখা (UTF-8), সবসময় একটি রেফারেন্সের (reference) মাধ্যমে ব্যবহৃত: `&str` | |
| `never` | যে ফাংশন কখনো ফেরে না, তার জন্য | |

ছোট নাম: `int` হলো `isize`, `uint` হলো `usize`, `byte` হলো `u8`, `float` হলো `f64`।

একটি সংখ্যা তার ব্যবহার অনুযায়ী টাইপ নেয় (`let x: u8 = 200`, `f(5)` যেখানে `f` একটি `i64` চায়)।
মেলানোর মতো কিছু না থাকলে পূর্ণসংখ্যা হয় `int` এবং দশমিক বিন্দুসহ সংখ্যা হয় `f64`।

### অন্য টাইপ থেকে তৈরি {#made-from-other-types}

| লেখা হয় | | উদাহরণ |
|---|---|---|
| `[N]T` | একটি অ্যারে (array): N-টি মান, নির্দিষ্ট সংখ্যক | `[4]i32`, `[0; 4]` |
| `[]T` | একটি স্লাইস (slice): অ্যারে বা লিস্টের একটি অংশ, `&[]T` হিসেবে ব্যবহৃত | `&a[1..3]`, `list.items()` |
| `&T` / `&mut T` | একটি রেফারেন্স: পড়ার জন্য / বদলানোর জন্য ধার (borrow) | `&name`, `&mut count` |
| `*const T` / `*mut T` | একটি র পয়েন্টার (raw pointer; ব্যবহারে `unsafe` লাগে) | `a.ptr()` |
| `T?` | একটি `T`, অথবা `null` | `User?` |
| `T!` | একটি `T`, অথবা একটি `Error` | `string!` |
| `T!E` | একটি `T`, অথবা `E` টাইপের একটি ত্রুটি | `i32!ParseError` |
| `!` | কিছু না, অথবা একটি `Error` | `function save(): !` |
| `function(A, B): R` | একটি ফাংশন বা ক্লোজার (closure) | `function(i32): i32` |
| `Future[T]` | একটি `async function` কল করলে যা পাওয়া যায় | |

## বিল্ট-ইন মেথড {#built-in-methods}

| কিসের উপর | মেথড | |
|---|---|---|
| অ্যারে, স্লাইস | `len()` | কয়টি আইটেম |
| অ্যারে, স্লাইস | `ptr()` | প্রথম আইটেমের ঠিকানা (একটি র পয়েন্টার) |
| `&str` | `len()` | বাইটে এর দৈর্ঘ্য |
| `&str` | `bytes()` | এর UTF-8 বাইটগুলো (`&[]u8`) |
| র পয়েন্টার | `add(n)` | n আইটেম পরের ঠিকানা |
| পূর্ণসংখ্যা | `wrappingAdd(x)`, `wrappingSub(x)`, `wrappingMul(x)` | এমন গণিত যা থেমে না গিয়ে ঘুরে আসে (wrap around) |

`&str` তুলনা করা যায় `== != < <= > >=` দিয়ে (বাইট ধরে ধরে, যা Unicode ক্রম)। স্ট্রাক্ট (struct),
এনাম (enum) ও অ্যারে তুলনা করা যায় `==` ও `!=` দিয়ে, অংশ ধরে ধরে, যখন তাদের সব অংশ তা পারে (মেমরির
মালিক এমন টাইপ নয়, যেমন `List`)।

### লেখার মেথড {#text-methods}

`&str` ও `string`-এর উপর, প্রতিটি প্রোগ্রামে (`core.text`-এর ফাংশনগুলো):

| মেথড | |
|---|---|
| `s.trim()`, `s.trimStart()`, `s.trimEnd()` | দুই প্রান্তের ফাঁকা জায়গা ছাড়া |
| `s.split(",")`, `s.lines()`, `s.words()` | অংশগুলো, `List[&str]` হিসেবে |
| `s.contains(part)`, `s.startsWith(part)`, `s.endsWith(part)` | লেখায় এটি আছে কি না |
| `s.find(part)`, `s.findLast(part)` | এর বাইট অবস্থান, অথবা `null` |
| `s.count(part)` | এটি কতবার আছে |
| `s.replace(from, to)`, `s.repeat(n)`, `s.toLower()`, `s.toUpper()` | একটি নতুন `string` |
| `s.parseInt()`, `s.parseFloat()` | সংখ্যাটি, অথবা `null` |
| `s.chars()`, `s.charCount()` | এর অক্ষরগুলো, কয়টি |
| `s.isAt(i, part)` | বাইট অবস্থান i-তে `part` আছে কি না |

```
প্রতি field মধ্যে line.split(",") { println(field.trim()) }
ধরি age = input.trim().parseInt().or(0)
```

লেখার রেঞ্জ (range) বাইট গোনে এবং অবশ্যই অক্ষরের মাঝখানে শুরু ও শেষ হতে হবে: `&s[0..3]`।

## প্রেলিউড {#the-prelude}

প্রতিটি প্রোগ্রামে এগুলো থাকে, কোনো `import` ছাড়াই।

### লেখা ও থামানো {#printing-and-stopping}

| ইংরেজি | বাংলা | |
|---|---|---|
| `print(value)` | `লিখুন` | কনসোলে একটি মান লেখে |
| `println(value)` | `লাইনলিখুন` | একটি মান ও একটি লাইন বিরতি লেখে |
| `eprint(value)` | `ত্রুটিলিখুন` | স্ট্যান্ডার্ড এরর (standard error)-এ লেখে |
| `eprintln(value)` | `ত্রুটিলাইনলিখুন` | স্ট্যান্ডার্ড এরর-এ লেখে, লাইন বিরতিসহ |
| `printInt(n)` | | একটি পূর্ণসংখ্যা (`i64`) লেখে |
| `flush()` | `খালিকরুন` | এ পর্যন্ত যা লেখা হয়েছে তা পাঠায় (ফাইল বা পাইপে আউটপুট জমিয়ে রাখা হয় এবং বড় অংশে পাঠানো হয়; কনসোলে সঙ্গে সঙ্গে) |
| `error(value)` | `ব্যর্থ` | `return error(...)`-এ: এই ত্রুটি দিয়ে ব্যর্থ হয়; লেখা থেকে একটি `Error` তৈরি হয় |
| `panic(message)` | `আতঙ্ক` | প্রোগ্রাম থামায়: `panic: message`, এক্সিট কোড ১০১ |
| `assert(condition)` | `নিশ্চিতকরুন` | শর্তটি মিথ্যা হলে প্রোগ্রাম থামায়, কোথায় তা জানিয়ে |

লেখা যেমন আছে তেমনই লেখা হয়; অন্য যেকোনো মান `"{value}"` হিসেবে দেখানো হয়: `println(n)`,
`println(point)`, `println("x = {x}")`। প্রতিটি টাইপ দেখানো যায়
([syntax.md](syntax.md#printing-values))।

`println(text)` লেখাটি কপি না করে সরাসরি লেখে।

### string {#string}

যে লেখা বাড়তে পারে; নিজের মেমরির মালিক।

| ইংরেজি | বাংলা | |
|---|---|---|
| `string.new()` | `নতুন` | একটি খালি স্ট্রিং |
| `string.from(text)` | `থেকে` | এই লেখাসহ একটি স্ট্রিং |
| `string.withCapacity(n)` | | খালি, n বাইটের জায়গাসহ |
| `string.fromBytes(list)` | | UTF-8 বাইট থেকে, অথবা সেগুলো UTF-8 না হলে `null` |
| `s.text()` | `লেখা` | এর লেখা, `&str` হিসেবে |
| `s.len()` | `দৈর্ঘ্য` | বাইটে এর দৈর্ঘ্য |
| `s.isEmpty()` | `খালি` | এটি খালি কি না |
| `s.push(text)` | `যোগ` | শেষে লেখা যোগ করে |
| `s.pushChar(c)`, `s.pushByte(b)` | | একটি অক্ষর, একটি বাইট যোগ করে |
| `s.add(value)` | | `Display` আছে এমন যেকোনো মান যোগ করে |
| `s.bytes()` | | এর UTF-8 বাইটগুলো |
| `s.clear()` | `পরিষ্কার` | এটি খালি করে |
| `s.truncate(n)` | | প্রথম n বাইট রাখে |
| `s.copy()` | `অনুলিপি` | একই লেখাসহ দ্বিতীয় একটি স্ট্রিং |
| `s.free()` | | এর মেমরি এখনই ফেরত দেয় |

যেখানে `string` চাওয়া হয় সেখানে `"..."` লেখা চলে (এটি কপি করা হয়), এবং `s == "text"` তুলনা করে।

### ত্রুটি {#errors}

`Error` (`ত্রুটি`) হলো `T!`-এর ত্রুটি:

| | |
|---|---|
| `Error.new(message)` (`নতুন`) | একটি বার্তাসহ ত্রুটি (ধরন `Other`) |
| `Error.of(kind, message)` | একটি ধরনসহ ত্রুটি: `Error.of(ErrorKind.TimedOut, "no answer")` |
| `err.message` (`বার্তা`) | বার্তাটি, মানুষের জন্য |
| `err.kind` | ধরনটি, কোডের জন্য |
| `err.is(kind)` | এটি এই ধরনের কি না |
| `f().context(text)` | একটি `T!`-এর উপর: ব্যর্থ হলে, একই ত্রুটি, তার বার্তা `text: `-এর পরে |
| `"{err}"`, `println(err)` | বার্তাটি |

`ErrorKind`: `Other`, `NotFound`, `PermissionDenied`, `AlreadyExists`, `InvalidInput`,
`InvalidData`, `UnexpectedEnd`, `TimedOut`, `Interrupted`, `WouldBlock`, `ConnectionRefused`,
`ConnectionReset`, `ConnectionAborted`, `NotConnected`, `AddressInUse`,
`AddressNotAvailable`, `BrokenPipe`, `HostNotFound`, `NetworkUnreachable`, `Unsupported`।

```
ধরি text = fs.readFile(path) অথবা err {
    যদি err.is(ErrorKind.NotFound) { ফেরত defaults() }
    ফেরত error(err)
}
```

যখন `main` একটি ত্রুটি ফেরত দেয়, প্রোগ্রাম সেটি লেখে, সঙ্গে কোথায় তৈরি হয়েছিল (`return error`) এবং
যে প্রতিটি `?` সেটি উপরে পাঠিয়েছে, এবং কোড ১ দিয়ে বের হয়।

### ইন্টারফেস {#interfaces}

| ইন্টারফেস | অর্থ | কাদের আছে |
|---|---|---|
| `Display` | লেখা হিসেবে দেখানো যায়: `function format(self, out: &mut string)` | প্রতিটি টাইপের: `implement Display for ...` আপনার নিজের রূপ দেয়; না থাকলে কম্পাইলার এটি তৈরি করে |
| `Eq` | `==`, `!=` | সংখ্যা, `char`, `bool`, লেখা, এবং এগুলো দিয়ে তৈরি স্ট্রাক্ট, এনাম ও অ্যারে |
| `Ord` | `<`, `<=`, `>`, `>=` | সংখ্যা, `char` |
| `Num` | `+`, `-`, `*`, `/`, `%` | সংখ্যা |
| `Copy` | সরানোর (move) বদলে কপি হয় ([memory.md](memory.md#copying)) | সংখ্যা, `bool`, `char`, রেফারেন্স, Copy ফিল্ড দিয়ে তৈরি স্ট্রাক্ট ও এনাম |
| `Send` | অন্য থ্রেডে (thread) যেতে পারে | বেশিরভাগ টাইপ; রেফারেন্স বা `shared` নয় |

এগুলো সীমা (bound) হিসেবে ব্যবহৃত হয়: `function max[T: Ord](a: T, b: T): T`।

## লিস্ট ও ম্যাপ {#lists-and-maps}

এগুলো ইমপোর্ট করুন: `import alloc.list { List }`, `import alloc.map { Map }`। দুটোই চলে যাওয়ার সময়
তাদের আইটেমগুলো পরিষ্কার করে।

### List (`তালিকা`) {#list-তালিকা}

| ইংরেজি | বাংলা | |
|---|---|---|
| `List.new()` | `নতুন` | একটি খালি লিস্ট |
| `list.push(x)` | `যোগ` | শেষে যোগ করে |
| `list.pop()` | `শেষগ্রহণ` | শেষেরটি তুলে নেয় (খালি হলে `null`) |
| `list.at(i)` | `ঘরে` | i-তে থাকা আইটেম (i শেষের পরে হলে প্রোগ্রাম থামায়) |
| `list.get(i)` | `গ্রহণ` | i-তে থাকা আইটেম, অথবা `null` |
| `list.set(i, x)` | `রাখুন` | i-তে থাকা আইটেম বদলে দেয় |
| `list.insert(i, x)` | `সংযোজন` | x-কে i-তে রাখে, বাকিগুলো সরিয়ে |
| `list.remove(i)` | `মুছুন` | i-তে থাকা আইটেম বের করে নেয় |
| `list.first()`, `list.last()` | | প্রথম, শেষ আইটেম, অথবা `null` |
| `list.len()` | `দৈর্ঘ্য` | কয়টি আইটেম |
| `list.isEmpty()` | `খালি` | কোনোটি নেই কি না |
| `list.items()` | `উপাদান` | সব আইটেম, একটি স্লাইস হিসেবে: `for x in list.items()` |
| `list.itemsMut()` | | সব আইটেম, বদলানোর জন্য |
| `list.pushAll(slice)` | | একটি স্লাইসের প্রতিটি আইটেম যোগ করে |
| `list.sort()` | `সাজান` | আইটেমগুলো ক্রমে সাজায়, ছোটটি আগে (যেসব আইটেমে `<` আছে) |
| `list.sortBy((a, b) => a.age < b.age)` | | আইটেমগুলো এই ক্রমে সাজায় |
| `list.contains(&x)` | `আছে` | কোনো আইটেম x-এর সমান কি না (যেসব আইটেমে `==` আছে) |
| `list.indexOf(&x)` | `অবস্থান` | x-এর সমান প্রথম আইটেমের অবস্থান, অথবা `null` |
| `list.reverse()` | `উল্টান` | আইটেমগুলো উল্টো ক্রমে |
| `list.clear()` | `পরিষ্কার` | সব আইটেম মুছে ফেলে |
| `list.truncate(n)` | | প্রথম n-টি রাখে |
| `list.free()` | | এর মেমরি এখনই ফেরত দেয় |

### Map (`অভিধান`) {#map-অভিধান}

| ইংরেজি | বাংলা | |
|---|---|---|
| `Map.new()` | `নতুন` | একটি খালি ম্যাপ |
| `map.set(key, value)` | `রাখুন` | একটি কি (key)-এর মান রাখে |
| `map.get(key)` | `গ্রহণ` | মানটি, অথবা `null` |
| `map.getOr(key, default)` | | মানটি, অথবা `default` |
| `map.at(key)` | `ঘরে` | মানটি (কি-টি না থাকলে প্রোগ্রাম থামায়) |
| `map.has(key)` | `আছে` | কি-টি আছে কি না |
| `map.remove(key)` | `মুছুন` | কি-টি বের করে নেয়; তার মান, অথবা `null` |
| `map.keys()` | `চাবিগুলো` | সব কি |
| `map.values()` | `মানগুলো` | সব মান |
| `map.each((k, v) => ...)` | | প্রতিটি কি ও মান ঘুরে দেখে |
| `map.len()`, `map.isEmpty()`, `map.clear()`, `map.free()` | | |

কি: সংখ্যা, `char`, `bool`, লেখা, এবং এগুলো দিয়ে তৈরি স্ট্রাক্ট ও এনাম (তাদের `Hash` ও
`==` কম্পাইলার তৈরি করে; `implement Hash for Key { ... }` আপনার নিজেরটি দেয়)।

## লাইব্রেরি {#the-library}

যা দরকার তা ইমপোর্ট করুন: `import std.fs`, `import core.text { trim }`।

### core: সব জায়গায় চলে, মাইক্রোকন্ট্রোলারেও {#core-works-everywhere-microcontrollers-too}

| মডিউল | |
|---|---|
| `core.text` | লেখা: `split`, `trim`, `find`, `replace`, `lines`, `chars`, `parseInt`, `parseFloat`, `toUpper`, ... |
| `core.math` | `min`, `max`, `abs`, `sqrt`, `pow`, `sin`, `cos`, `log`, `PI`, ... |
| `core.float` | সংখ্যা থেকে লেখা ও লেখা থেকে সংখ্যা, নিখুঁতভাবে |
| `core.json` | JSON পড়া ও লেখা |
| `core.regex` | রেগুলার এক্সপ্রেশন (regular expression; সবসময় লিনিয়ার সময়ে) |
| `core.compress` | DEFLATE, gzip, zlib |
| `core.tar` | tar আর্কাইভ |
| `core.io` | `Reader`, `Writer`, বাফার করা পড়া ও লেখা |
| `core.bytes` | বাইট ক্রম, তুলনা, `Buffer` |
| `core.encoding` | hex ও base64 |
| `core.bits` | বিট অপারেশন |
| `core.hash` | হ্যাশ মান (`Map` যা ব্যবহার করে) |
| `core.mem` | টাইপের আকার, র মেমরি |
| `core.atomic` | অ্যাটমিক পূর্ণসংখ্যা, থ্রেডের জন্য |
| `core.future` | `async` যার উপর তৈরি |
| `core.crypto.*` | SHA-2, HMAC, HKDF, PBKDF2, AES-GCM, ChaCha20-Poly1305, X25519, ECDSA, RSA; পুরোনো প্রোটোকলের জন্য SHA-1 ও MD5 |
| `core.x509`, `core.pem`, `core.asn1`, `core.keys` | সার্টিফিকেট ও কি |
| `core.tls` | TLS প্রোটোকল, সকেট ছাড়া |
| `core.cortexm` | ARM Cortex-M মাইক্রোকন্ট্রোলার: ইন্টারাপ্ট, SysTick |

### alloc: হিপ লাগে {#alloc-needs-a-heap}

| মডিউল | |
|---|---|
| `alloc.string` | `string` (প্রেলিউডে আছে) |
| `alloc.list` | `List` |
| `alloc.map` | `Map` |
| `alloc.box` | `Box`: হিপে একটি মান |
| `alloc.shared` | `shared`: একাধিক মালিকসহ একটি মান |
| `alloc.sort` | `sort`, `sortBy` |
| `alloc.iter` | ইটারেটর (iterator) |

### std: অপারেটিং সিস্টেম লাগে {#std-needs-an-operating-system}

| মডিউল | |
|---|---|
| `std.fs` | ফাইল ও ফোল্ডার |
| `std.path` | লেখা হিসেবে ফাইলের পাথ |
| `std.io` | ব্যবহারকারী যা টাইপ করেন তা পড়া |
| `std.env` | এনভায়রনমেন্ট ভেরিয়েবল, বর্তমান ফোল্ডার |
| `std.process` | কমান্ড লাইন, প্রোগ্রাম চালানো, বের হওয়া |
| `std.command` | `Command`: পাইপ, ইনপুট, টাইমআউটসহ প্রোগ্রাম চালানো |
| `std.args` | অপশন ও আর্গুমেন্ট |
| `std.time` | ঘড়ি, `Duration`, তারিখ, টাইম জোন |
| `std.random` | সিস্টেম থেকে র‍্যান্ডম সংখ্যা |
| `std.thread`, `std.sync` | থ্রেড, এবং তাদের মধ্যে ডেটা ভাগাভাগি |
| `std.task` | `async` ফাংশন চালানো |
| `std.net` | TCP ও UDP, লোকাল সকেট (প্রোগ্রামের মধ্যে), নাম খোঁজা |
| `std.signal` | Ctrl+C ও থামার অনুরোধ: `stopRequested`, `waitForStop`, `stopped` |
| `std.http`, `std.url` | HTTP ক্লায়েন্ট ও সার্ভার, URL |
| `std.tls`, `std.certs` | TLS (HTTPS) সংযোগ, সিস্টেমের সার্টিফিকেট |
| `std.zip` | zip আর্কাইভ |
| `std.term` | টার্মিনাল: রং, আকার, পাসওয়ার্ড |
| `std.test` | `bnl test` যা ব্যবহার করে |
