# ভিত্তি {#the-foundation}

Bnlang আপনাকে যার ওপর ভিত্তি করে গড়ার সুযোগ দেয়: লাইব্রেরির (library) স্তরগুলো, যে ইন্টারফেসগুলো (interface) সবাই ভাগ করে,
আর কম্পাইলার (compiler) যে হুকগুলো খোলা রাখে। একটি লাইব্রেরি বা প্যাকেজ (package) লেখার আগে এটি পড়ুন।

## স্তরগুলো {#the-layers}

```
 std     needs an operating system     files, net, http, tls, threads, processes, time
  |
 alloc   needs a heap                  List, Map, string, Box, sort
  |
 core    needs nothing                 text, math, bytes, io, json, regex, crypto, x509, tls
```

- **`core`** সব জায়গায় চলে: প্রতিটি OS-এ, WebAssembly-তে আর মাত্র কয়েক KB RAM-এর একটি
  মাইক্রোকন্ট্রোলারেও (microcontroller)। আপনি ভরার জন্য একটি `List` না দিলে এটি কখনো মেমরি (memory) বরাদ্দ করে না।
- **`alloc`** হিপ মেমরি যোগ করে। মাইক্রোকন্ট্রোলারেও এটি থাকে (ভেরিয়েবল (variable) আর
  স্ট্যাকের মাঝের RAM)।
- **`std`** অপারেটিং সিস্টেমের সঙ্গে কথা বলে (Windows, Linux, macOS; এর একাংশের জন্য WASI)।
- **প্রিলিউড (prelude)** (`print`, `println`, `string`, `List`, `Map`, `Error`, `error(...)`) কোনো import ছাড়াই
  প্রতিটি ফাইলে থাকে: দেখুন [builtins.md](builtins.md)।

**একটি লাইব্রেরির নিয়ম:** যে সবচেয়ে নিচের স্তরে কাজটি হয়ে যায় তার ওপর নির্ভর করুন। `core` + `alloc`-এর ওপর লেখা একটি পার্সার, একটি প্রোটোকল
বা একটি ড্রাইভার প্রতিটি টার্গেটে (target) চলে; যে অংশে OS লাগে
(সকেট খোলা, ফাইল পড়া) সেটি ওপরে একটি পাতলা স্তরে রাখুন, বা যিনি ডাকছেন তাঁর ওপর ছেড়ে দিন।

লাইব্রেরি নিজেও এই নিয়ম মানে। `core.tls` কোনো ইনপুট বা আউটপুট ছাড়া TLS: এটি
যে বাইটগুলো এসেছে তা নেয় আর পাঠানোর বাইটগুলো দেয়। `std.tls` একে একটি `TcpStream`-এর সঙ্গে জোড়ে। একই
`core.tls` একটি চিপের (chip) সিরিয়াল লাইনের ওপরেও চলতে পারত।

## সবাই যে ইন্টারফেসগুলো ভাগ করে {#interfaces-everything-shares}

### Reader আর Writer (`core.io`) {#reader-and-writer-coreio}

```
প্রকাশ্য ইন্টারফেস Reader { ফাংশন read(পরিবর্তনশীল নিজ, buffer: &পরিবর্তনশীল []u8): usize! }
প্রকাশ্য ইন্টারফেস Writer { ফাংশন write(পরিবর্তনশীল নিজ, data: &[]u8): usize!  ফাংশন flush(পরিবর্তনশীল নিজ): ! }
```

ফাইল, কনসোল, `bytes.Buffer`, `TcpStream`, `LocalStream`, `TlsStream`, একটি চাইল্ড
প্রসেসের পাইপ, একটি HTTP রিকোয়েস্টের বডি আর একটি স্ট্রিম করা HTTP রেসপন্স সবই Reader এবং/অথবা
Writer। আপনার কোড `R: Reader`-এর জন্য লিখুন, তাহলে এটি এদের সবগুলোতেই চলবে:

```
আমদানি core.io { Reader, BufferedReader }

প্রকাশ্য ফাংশন countLines[R: Reader](input: R): usize! {
    চলক lines = BufferedReader.new(input)
    চলক line = string.new()
    চলক n: usize = 0
    যতক্ষণ lines.readLine(&পরিবর্তনশীল line)? { n += 1 }
    ফেরত n
}

countLines(File.open("notes.txt")?)?          // একটি ফাইল
countLines(TcpStream.connect("host:7")?)?     // একটি সকেট, একই কোড
```

যেকোনো Reader/Writer-এর সহায়ক: `readAll`, `readText`, `readExact`, `writeAll`, `writeText`,
`copy`, `BufferedReader` (`readLine`, `readUntil`), `BufferedWriter`।

### ত্রুটি (`Error`, `ErrorKind`) {#errors-error-errorkind}

যে ফাংশন (function) ব্যর্থ হতে পারে সেটি `T!` ফেরত দেয়। ত্রুটিগুলোকে (error) একটি ধরন দিন, যাতে যিনি ডাকছেন তিনি
বার্তা না পড়েই সিদ্ধান্ত নিতে পারেন:

```
ফেরত error(Error.of(ErrorKind.InvalidData, "line {n}: expected a number"))

ধরি text = fs.readFile(path) অথবা err {
    যদি err.is(ErrorKind.NotFound) { ফেরত defaults() }
    ফেরত error(err)
}
ধরি more = fs.readFile(other).context("reading {other}")?   // কোথায় ঘটেছে তা যোগ করে
```

লাইব্রেরি যে ধরনগুলো ব্যবহার করে: `NotFound`, `PermissionDenied`, `InvalidInput`, `InvalidData`,
`AlreadyExists`, `UnexpectedEnd`, `TimedOut`, `ConnectionRefused`, `ConnectionReset`,
`BrokenPipe`, `HostNotFound`, `Unsupported`, `Other`, ... আপনার লাইব্রেরিতেও এগুলোই ব্যবহার করুন।

### Display {#display}

প্রতিটি টাইপকে (type) একটি স্ট্রিংয়ে (string) বসানো যায় (`"{value}"`)। লেখাটি নিজে বেছে নিতে `Display` ইমপ্লিমেন্ট করুন।

### Handler আর Next (`std.http`) {#handler-and-next-stdhttp}

HTTP সার্ভার যেকোনো `Handler` নেয়; একটি `Router` তেমনই একটি। মিডলওয়্যার হলো একটি ফাংশন
`function(&mut Request, &Next): Response!`। সেশন, কুকি, লগইন,
CORS বা লগিংয়ের জায়গা এটিই, একটি প্যাকেজ হিসেবে:

```
// একটি প্যাকেজ "session": একটি কুকি যা ভিজিটরের নাম দেয়
প্রকাশ্য ফাংশন sessions(req: &পরিবর্তনশীল Request, next: &Next): Response! {
    ধরি id = cookieOf(req, "sid") অথবা { newId() }
    req.setLocal("session", id.text())
    চলক res = next.run(req)?
    res.headers.add("Set-Cookie", "sid={id}; HttpOnly; Path=/")
    ফেরত res
}

// এটি ব্যবহার করা একটি প্রোগ্রাম
r.use(session.sessions)
```

একটি ভিউ ইঞ্জিন হলো একটি টেমপ্লেট আর কিছু মান (value) থেকে একটি `Response.html(...)`-এ যাওয়ার একটি ফাংশন; এর
সার্ভার থেকে কিছুই লাগে না।

## কম্পাইলার যে হুকগুলো খোলা রাখে {#hooks-the-compiler-leaves-open}

| হুক | এটি কীসের জন্য |
|---|---|
| `@export("name")` | এমন একটি ফাংশন যা অন্যরা ওই নামে ডাকে: C, লিংকার, লাইব্রেরির হুক |
| `bnl_console_write` | একটি চিপে `print` কোথায় যায় (একটি UART, USB) |
| `bnl_random_fill` | একটি চিপে `std.random` কোথা থেকে বাইট পায় |
| `bnl_chip_start` | চিপ চালু হওয়ার কোড, ভেরিয়েবলগুলো তৈরি হওয়ার আগে |
| `chips/NAME.chip` | একটি প্যাকেজে একটি চিপ: যে প্রোগ্রামগুলো এটি ব্যবহার করে সেগুলোর জন্য `--target NAME` কাজ করে |
| `@link("lib")`, `extern "C"` | একটি C লাইব্রেরি ([ffi.md](ffi.md)) |
| `extern "js"` | একটি WebAssembly প্রোগ্রাম আর তার পেজের মধ্যের ফাংশন ([webassembly.md](webassembly.md)) |
| `@os`, `@arch`, `@chip` | কেবল একটি সিস্টেমের জন্য একটি ঘোষণা |

## কোনটি কোথায় গড়বেন {#what-to-build-where}

| আপনি চান | যার ওপর গড়বেন | যেভাবে |
|---|---|---|
| একটি ফাইল ফরম্যাট, একটি প্রোটোকল, একটি পার্সার | `core` (+ `alloc`), Reader/Writer | একটি প্যাকেজ, সব জায়গায় চলে |
| একটি সেন্সর বা ডিসপ্লে ড্রাইভার | `core.mem` রেজিস্টার, বা আপনার নিজের সংজ্ঞায়িত একটি I2C/SPI ইন্টারফেস | একটি প্যাকেজ |
| একটি চিপ | একটি চিপ ফাইল + `regs`, `gpio`, `uart` | একটি প্যাকেজ ([microcontrollers.md](microcontrollers.md)) |
| একটি ডেটাবেস ড্রাইভার | `std.net` (বা `LocalStream`), লগইনের জন্য `core.crypto` | একটি প্যাকেজ |
| ওয়েব সেশন, কুকি, টেমপ্লেট | `Router` মিডলওয়্যার, `Request.locals` | একটি প্যাকেজ |
| Bnlang থেকে একটি C লাইব্রেরি | `bnl bind` + একটি নিরাপদ মোড়ক | একটি প্যাকেজ ([ffi.md](ffi.md)) |
| অন্য ভাষাগুলোর জন্য একটি Bnlang লাইব্রেরি | `@export`, `--emit dll` | একটি `.dll`/`.so` + `.h` |

কীভাবে একটি প্যাকেজ বানাবেন ও প্রকাশ করবেন: [packages.md](packages.md)।
