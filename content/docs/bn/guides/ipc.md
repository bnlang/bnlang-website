# প্রোগ্রামে প্রোগ্রামে কথা বলা {#programs-talking-to-each-other}

একই কম্পিউটারের অন্য প্রোগ্রামের (program) সঙ্গে (প্রসেস, পাইপ, লোকাল সকেট, সিগন্যাল) আর
নিজের থ্রেডগুলোর (thread) সঙ্গে একটি Bnlang প্রোগ্রাম যেভাবে কাজ করতে পারে। আলাদা কম্পিউটারের মধ্যে: `std.net` (TCP,
UDP) আর `std.http`।

| আপনি চান | ব্যবহার করুন |
|---|---|
| একটি প্রোগ্রাম চালিয়ে তার আউটপুট পেতে | `Command.output()` |
| চলমান একটি চাইল্ড প্রসেসের সঙ্গে তার stdin/stdout দিয়ে কথা বলতে | `Command.spawn()` + পাইপ |
| দীর্ঘ সময় চলা একটি সার্ভিস যার সঙ্গে অন্য প্রোগ্রাম যুক্ত হয় | লোকাল সকেট (`LocalListener`) |
| Ctrl+C বা একটি থামার অনুরোধে পরিচ্ছন্নভাবে থামতে | `std.signal` |
| একটি প্রোগ্রামের থ্রেডগুলোর মধ্যে কাজ ভাগ করতে | `std.thread`, `std.sync` |

## অন্য প্রোগ্রাম চালানো (`std.process`) {#running-other-programs-stdprocess}

```
আমদানি std.process { Command, Stdio }

ধরি r = Command.new("git").args(&["log", "-1"]).dir("repo").timeout(Duration.seconds(5)).output()?
println("{r.code} {r.outText()}")

ধরি s = process.shell("ls | wc -l")?           // sh -c, বা Windows-এ cmd /c
```

- `Command`: `arg`, `args`, `dir`, `env`, `removeEnv`, `clearEnv`, `input` / `inputText`,
  `stdin` / `stdout` / `stderr(Stdio.Piped | Null | Inherit)`, `timeout`।
- `output()` সবকিছু ধরে রাখে; `status()` একে কনসোল ব্যবহার করতে দেয় আর এক্সিট কোড দেয়।
- আর্গুমেন্টগুলো যেমন আছে তেমনই পাঠানো হয়, কখনো শেলের মাধ্যমে নয় (কোটেশনের কোনো ঝামেলা নেই); কেবল
  `process.shell` একটি শেল ব্যবহার করে।

### পাইপ: চলার সময় একটি চাইল্ড প্রসেসের সঙ্গে কথা বলা {#pipes-talking-to-a-child-while-it-runs}

```
চলক child = Command.new("sort").stdin(Stdio.Piped).stdout(Stdio.Piped).spawn()?
চলক input = child.takeStdin() অথবা { ফেরত error("no stdin") }
চলক output = child.takeStdout() অথবা { ফেরত error("no stdout") }

io.writeText(&পরিবর্তনশীল input, "pear\napple\n")?
input.close()                                  // চাইল্ড প্রসেস তার ইনপুটের শেষ দেখতে পায়
println(io.readText(&পরিবর্তনশীল output)?)             // apple, pear
ধরি code = child.wait()?
```

পাইপগুলো Reader আর Writer ([foundation.md](foundation.md)), তাই লাইন রিডার আর
পার্সার এগুলোর ওপর ফাইলের মতোই কাজ করে। `waitFor(limit)`, `tryWait()` আর `kill()` চাইল্ড প্রসেসকে
নিয়ন্ত্রণ করে; async ফাংশনের (function) জন্য `child.waitAsync()` আর `Command.outputAsync()`।

## লোকাল সকেট (`std.net`) {#local-sockets-stdnet}

ঠিকানার বদলে একটি পাথ: একই কম্পিউটারের একটি সার্ভিসের জন্য (একটি ডেটাবেস, একটি ডেমন, একটি
এডিটরের ল্যাঙ্গুয়েজ সার্ভার)। `127.0.0.1`-এ TCP-র চেয়ে দ্রুত, আর কেবল যে প্রোগ্রামগুলো পাথটি খুলতে পারে
সেগুলোই যুক্ত হতে পারে। Linux, macOS আর Windows 10 ও পরের সংস্করণ।

```
আমদানি std.net { LocalListener, LocalStream }

// সার্ভিস
চলক server = LocalListener.bind("/tmp/app.sock")?     // পুরোনো পড়ে থাকা ফাইল বদলে দেওয়া হয়
প্রতি {
    চলক client = server.accept()?
    thread.spawn(সরান () => serve(&পরিবর্তনশীল client))
}

// এটি ব্যবহার করা একটি প্রোগ্রাম
চলক conn = LocalStream.connect("/tmp/app.sock")?
io.writeText(&পরিবর্তনশীল conn, "status\n")?
```

- একটি `LocalStream` একটি Reader আর Writer, টাইমআউট আর `shutdownWrite`-সহ, একটি
  `TcpStream`-এর মতোই: একটির জন্য লেখা প্রোটোকল অন্যটিতেও কাজ করে।
- লিসেনার বন্ধ করলে ফাইলটি মুছে যায়।
- async ফাংশনের জন্য `AsyncLocalListener` / `AsyncLocalStream`।
- Windows-এ, ব্যবহারকারীর নিজের একটি ফোল্ডারের (folder) পাথ ব্যবহার করুন (`process.temporaryFile("app")`)।

## পরিচ্ছন্নভাবে থামা (`std.signal`) {#stopping-cleanly-stdsignal}

```
আমদানি std.signal

যতক্ষণ !signal.stopRequested() { work() }   // Ctrl+C বা একটি থামার অনুরোধ: লুপ শেষ হয়
signal.waitForStop()                       // এমন একটি প্রোগ্রাম যা কেবল সার্ভ করে
অপেক্ষা signal.stopped()                     // একই কাজ, একটি async ফাংশনে
```

Ctrl+C, SIGTERM (Linux, macOS) আর, Windows-এ, কনসোল উইন্ডো বন্ধ করা বা
কম্পিউটার বন্ধ হওয়া ধরে। প্রথম কলেই ধরা শুরু হয়। দ্বিতীয় Ctrl+C প্রোগ্রামটি সঙ্গে সঙ্গে শেষ করে
(এক্সিট কোড ১৩০)।

## একটি প্রোগ্রামের থ্রেড (`std.thread`, `std.sync`) {#threads-in-one-program-stdthread-stdsync}

```
আমদানি std.thread
আমদানি std.sync { Mutex, Receiver }

ধরি total = Mutex.new(0)
ধরি mine = total.share()                      // একই মানের আরেকটি হ্যান্ডেল
ধরি t = thread.spawn(সরান () => {
    চলক n = mine.lock()
    *n.getMut() += 1
})
t.join()

ধরি inbox: Receiver[string] = Receiver.new()  // একটি চ্যানেল
ধরি outbox = inbox.sender()
thread.spawn(সরান () => { outbox.send(string.from("hello")) })
যতক্ষণ ধরি message = inbox.receive() { println(message.text()) }
```

- `Mutex[T]`: একবারে একটি থ্রেড; `Atomic`: লক ছাড়া একটি কাউন্টার; `Receiver` /
  `Sender`: একটি চ্যানেল।
- কেবল যে মানগুলো (value) পাঠানো নিরাপদ (`Send`) সেগুলোই অন্য থ্রেডে যায়: কম্পাইলার (compiler) তা যাচাই করে।
- `join()` ছাড়া চলে যাওয়া একটি `Thread`-এর জন্য অপেক্ষা করা হয়।
