# WebAssembly {#webassembly}

Bnlang প্রোগ্রাম WebAssembly (`.wasm`) হিসেবে বানানো যায়, এবং চালানো যায় কোনো WebAssembly রানটাইমে
(wasmtime, Node) বা কোনো ওয়েব পেজে। টার্গেট (target) হলো `wasm32-wasi`:

- **wasm32**: প্রসেসর, WebAssembly-র ৩২-বিট নির্দেশনা ফরম্যাট (`usize` ৩২ বিট)।
- **wasi**: সিস্টেম, WASI (preview 1), যে প্রচলিত উপায়ে একটি WebAssembly প্রোগ্রাম প্রিন্ট করে,
  ফাইল পড়ে, সময় জানে এবং বন্ধ হয়। নেটিভ প্রোগ্রামের জন্য Linux বা Windows যে কাজ করে, এটি
  সেই কাজ করে।

```
bnl run --target wasm32-wasi hello.bnl                # এটি চালায় (wasmtime, বা Node)
bnl build --release --target wasm32-wasi hello.bnl    # hello.wasm
bnl test --target wasm32-wasi                         # প্রোগ্রামের পরীক্ষাগুলো, রানটাইমে
```

## রানটাইমে (wasmtime, Node) {#in-a-runtime-wasmtime-node}

PATH-এ wasmtime থাকলে `bnl run` সেটি ব্যবহার করে, না থাকলে Node (এটি প্রোগ্রামের পাশে একটি ছোট
রানার স্ক্রিপ্ট লেখে এবং পরে সেটি মুছে দেয়)। `.wasm` ফাইলটি যেকোনো WASI preview 1 রানটাইমে
চলে:

```
wasmtime run --dir=. hello.wasm arg1 arg2
```

যা কাজ করে:

| | |
|---|---|
| `print`, `println`, `eprintln`, `io.readLine` | হ্যাঁ |
| `process.args()`, `process.exit(code)` | হ্যাঁ |
| `env.get`, `env.vars`, `env.set` | হ্যাঁ (`set` প্রোগ্রাম নিজের কাছে রাখে: WASI রানটাইমেরটা বদলাতে পারে না) |
| `std.fs`: পড়া, লেখা, যোগ করা, মোছা, নাম বদলানো, ফোল্ডার | রানটাইম যে ফোল্ডার খুলেছে তার ভেতরে (`--dir=.`; `bnl run` বর্তমান ফোল্ডার খোলে) |
| `env.currentDir`, `env.setCurrentDir` | হ্যাঁ: প্রোগ্রাম নিজের কাছে রাখে, `/` হলো খোলা ফোল্ডারটি |
| `std.time`: `now`, `sleep`, `unixSeconds` | হ্যাঁ (টাইম জোন: শুধু UTC) |
| `std.random` | হ্যাঁ (রানটাইমের জেনারেটর) |
| `List`, `Map`, `string`, JSON, regex, compression, crypto, `async` | হ্যাঁ |
| `std.thread` | `spawn` প্যানিক করে: একটিই থ্রেড |
| `std.net`, `std.http`, `std.tls` | নেটওয়ার্ক নেই |
| `Command` (অন্য প্রোগ্রাম) | ত্রুটি দেয় |

Windows-এ Node কোনো ফোল্ডারের ফাইলের তালিকা দিতে পারে না (`fs.listDir`); wasmtime পারে।

রানটাইমের কোনো পরীক্ষা (check) ব্যর্থ হলে, বা ১ MB স্ট্যাক ফুরিয়ে গেলে, সেটি একটি WebAssembly ট্র্যাপ (trap):
`bnl run` তা জানায় এবং 101 কোডে বন্ধ হয়। Node-এ, প্রোগ্রাম আগে যা প্রিন্ট করেছে তা তবুও দেখা যায়।

## ওয়েব পেজে {#in-a-web-page}

`bnl build -o site/app.wasm main.bnl` সঙ্গে **`site/app.js`**-ও লেখে: এই প্রোগ্রামের জন্য পেজের
রানার। একটি পেজ এটি লোড করে এবং প্রোগ্রাম শুরু করে:

```
site/
  app.wasm      the program
  app.js        its runner (made by bnl build)
  index.html    the page
```

### পেজ আর প্রোগ্রামের মধ্যে কল {#calling-between-the-page-and-the-program}

`extern "js"` ফাংশন দুটিকে যুক্ত করে:

```
// বডি ছাড়া: পেজ এটি দেয়। এটি কল করা নিরাপদ (`unsafe` লাগে না)।
বাহ্যিক "js" ফাংশন setText(id: &str, text: &str)
বাহ্যিক "js" ফাংশন now(): f64

// বডিসহ: প্রোগ্রামের নিজের, পেজ কল করার জন্য। নিজের নামেই এক্সপোর্ট হয়।
বাহ্যিক "js" ফাংশন clicked(name: &str): u32 {
    setText("count", "{name} clicked")
    ফেরত 1
}

ফাংশন main() {
    setText("title", "Hello from Bnlang")
}
```

```html
<script src="app.js"></script>
<script>
  bnl.start({
    print: (line, isError) => console.log(line),   // println, eprintln
    page: {                                         // প্রোগ্রামের বডি ছাড়া `extern "js"` ফাংশনগুলো
      setText(id, text) { document.getElementById(id).textContent = text; },
      now: () => Date.now(),
    },
  }).then((app) => {                                // main চলে গেছে
    document.getElementById("button").onclick = () => app.clicked("Rahim");
  });
</script>
```

`bnl.start` `app.wasm` লোড করে, `main` চালায়, এবং `app` দেয়, যাতে বডিসহ প্রতিটি `extern "js"`
ফাংশনের জন্য একটি করে JavaScript ফাংশন থাকে।

### Bnlang আর JavaScript-এর মধ্যে টাইপ {#types-between-bnlang-and-javascript}

| Bnlang | JavaScript |
|---|---|
| `&str` | স্ট্রিং |
| `&[]u8` | `Uint8Array` (একটি কপি, যখন প্রোগ্রাম এটি পেজকে দেয়) |
| `bool` | `true` / `false` |
| `i64`, `u64` | BigInt |
| `u32`, `usize` | সংখ্যা (0 থেকে 4294967295) |
| অন্য পূর্ণসংখ্যা, `f32`, `f64` | সংখ্যা |

টেক্সট আর বাইট দুই দিকেই প্যারামিটার হতে পারে। ফলাফল হয় সংখ্যা বা `bool`; পেজের কোনো ফাংশনের
কাছে প্রোগ্রামের জন্য টেক্সট থাকলে, সেটি প্রোগ্রামের কোনো একটি ফাংশন কল করে ফেরত দেয়।

প্রোগ্রামে আসা টেক্সট সরাসরি লেখা হয় সেই মেমরিতে, যা রানার প্রোগ্রামের জন্য রেখে দেয়; প্রতি
কলে কোনো নতুন মেমরি নেওয়া (allocation) হয় না। ছোট স্ট্রিংসহ একটি কলে লাগে প্রায় ০.২ µs, সংখ্যাসহ
একটি কলে প্রায় ০.১ µs।

### `bnl.start`-এর অপশন {#options-of-bnlstart}

| অপশন | |
|---|---|
| `print(line, isError)` | `println` (false) এবং `eprintln` / প্যানিক (true) কোথায় যায়। ডিফল্ট: কনসোল। |
| `page` | পেজের ফাংশনগুলো, নাম অনুযায়ী। |
| `args` | `process.args()` (ডিফল্ট: ফাইলের নাম)। |
| `wasm` | `.wasm`-এর অন্য একটি URL, বা এর বাইটগুলো (একটি `ArrayBuffer`)। |

`app.exports` কাঁচা WebAssembly এক্সপোর্টগুলো দেয়।

### প্রোগ্রাম যখন থেমে যায় {#when-the-program-stops}

কোনো কলের ভেতরে প্যানিক (বা `process.exit`) হলে তা `print` দিয়ে প্রিন্ট হয়, এবং প্রোগ্রামটিকে
থেমে যাওয়া বলে চিহ্নিত করা হয়: এর অবস্থা আধা-বদলানো থাকতে পারে, তাই আবার কল করলে
"the program stopped: load it again" থ্রো হয়। নতুন করে শুরু করতে পেজটি রিলোড করুন (বা আবার
`bnl.start` করুন)।

### পেজ যা পারে না {#what-a-page-cannot-do}

ফাইল নেই, ঘুমানো নেই (`time.sleep` সঙ্গে সঙ্গে ফেরে), থ্রেড নেই, প্রোগ্রাম থেকে সরাসরি নেটওয়ার্ক
নেই (তার বদলে একটি `extern "js"` ফাংশনের মাধ্যমে পেজের `fetch` কল করুন)।

ব্রাউজার `file://` ঠিকানা থেকে `.wasm` ফাইল লোড করে না: ফোল্ডারটি HTTP দিয়ে সার্ভ করুন
(`npx serve site`, বা যেকোনো ওয়েব সার্ভার)।

## একটি উদাহরণ {#an-example}

```
// main.bnl: ব্যবহারকারী লেখার সময় শব্দ গোনে
বাহ্যিক "js" ফাংশন setText(id: &str, text: &str)

বাহ্যিক "js" ফাংশন analyze(input: &str) {
    চলক words: u32 = 0
    চলক inWord = মিথ্যা
    প্রতি b মধ্যে input.bytes() {
        ধরি space = b == ' ' যেমন u8 || b == '\n' যেমন u8
        যদি !space && !inWord { words += 1 }
        inWord = !space
    }
    setText("words", "{words} words")
}

ফাংশন main() {
    setText("status", "ready")
}
```

```html
<!-- site/index.html -->
<p id="status">loading...</p>
<textarea id="input"></textarea>
<p id="words"></p>
<script src="app.js"></script>
<script>
  bnl.start({
    page: { setText(id, text) { document.getElementById(id).textContent = text; } },
  }).then((app) => {
    const input = document.getElementById("input");
    input.oninput = () => app.analyze(input.value);
  });
</script>
```

```
bnl build --release --target wasm32-wasi -o site/app.wasm main.bnl
npx serve site
```

## এটি কীভাবে কাজ করে {#how-it-works}

- কম্পাইলারের WebAssembly কোড জেনারেটর (LLVM-এর, bnl-backend 23.1.7-3 বা পরের সংস্করণে) কোড
  তৈরি করে; LLD-এর wasm লিংকার সেটি লিংক করে। স্ট্যাক (১ MB) মেমরিতে সবার আগে থাকে, তাই এটি ফুরিয়ে
  গেলে ডেটার ওপর লেখার বদলে ট্র্যাপ হয়; হিপ থাকে প্রোগ্রামের ডেটার পরে এবং `memory.grow` দিয়ে
  বাড়ে (একবারে ১ MB বা তার বেশি)।
- প্রোগ্রামের শুরু হলো `_start`: এটি `main` চালায় এবং তার কোড দিয়ে বন্ধ হয় (WASI-র
  `proc_exit`)।
- লাইব্রেরির WASI অংশগুলো `@os("wasi")` (std/wasi.bnl-এ WASI-র ফাংশনগুলো আছে)। শুধু
  WebAssembly-র জন্য কোড `@os("wasi")` বা `@arch("wasm32")` ব্যবহার করতে পারে।
- বডি ছাড়া `extern "js"` ইমপোর্ট হয় `env` মডিউল থেকে (অন্যটি হলে `@link("name")` দিয়ে); টেক্সট
  হয় দুটি প্যারামিটার, এর ঠিকানা আর এর দৈর্ঘ্য। বডিসহ হলে ফাংশনটি এক্সপোর্ট হয়। রানার (`app.js`)
  দুই দিকেই রূপান্তর করে, এই ফাংশনগুলোর সেই টেবিল থেকে যা কম্পাইলার এর ভেতরে লিখে দেয়।
- প্রোগ্রাম আরও এক্সপোর্ট করে `memory`, `bnl_alloc` / `bnl_free` (পেজ থেকে আসা টেক্সটের জন্য
  মেমরি), `bnl_flush` (`print` যা রেখে দিয়েছে) এবং `__stack_pointer` (ট্র্যাপের পরে রিসেট হয়)।
