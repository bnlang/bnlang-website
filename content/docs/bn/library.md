# লাইব্রেরি {#the-library}

যা দরকার তা import করুন: `import std.fs`, `import core.json`। `core` সবখানে চলে, মাইক্রোকন্ট্রোলারেও; `std`-এর জন্য অপারেটিং সিস্টেম লাগে।

## core: সবখানে চলে {#core-works-everywhere}

| | |
|---|---|
| [`core.text`](library/core-text.md) | লেখা: খোঁজা, ভাগ করা, ছাঁটা ও সংখ্যা পড়া |
| [`core.math`](library/core-math.md) | সংখ্যা: ছোট ও বড়, পরম মান, আর `f64`-এর ফাংশন যেমন `sqrt`, `pow`, `sin` ও `log` |
| [`core.json`](library/core-json.md) | JSON: লেখা থেকে একটি `Value` পড়া, মান তৈরি করা, আর আবার লেখা |
| [`core.regex`](library/core-regex.md) | রেগুলার এক্সপ্রেশন, লেখার দৈর্ঘ্যের সমানুপাতিক সময়ে |
| [`core.io`](library/core-io.md) | বাইটের প্রবাহ: একটি `Reader` বাইট দেয়, একটি `Writer` বাইট নেয়, আর দুটিরই বাফার করা রূপ |
| [`core.bytes`](library/core-bytes.md) | বাইট: big- ও little-endian ক্রমে সংখ্যা, তুলনা, আর `Buffer` |
| [`core.encoding`](library/core-encoding.md) | বাইটকে লেখায় আর ফেরত: hex ও base64 |
| [`core.hash`](library/core-hash.md) | হ্যাশ মান: একটি মান থেকে হিসাব করা সংখ্যা, সমান মানের জন্য একই। `Map` এগুলো ব্যবহার করে |
| [`core.compress`](library/core-compress.md) | কম্প্রেশন: DEFLATE, gzip ও zlib, তাদের চেকসামসহ |
| [`core.tar`](library/core-tar.md) | Tar আর্কাইভ: মেমরিতে লেখা ও পড়া |
| [`core.atomic`](library/core-atomic.md) | মেমরিতে পূর্ণসংখ্যার atomic অপারেশন, থ্রেডের মধ্যে মেমরি ভাগ করা কোডের জন্য |
| [`core.tls`](library/core-tls.md) | TLS 1.3, ক্লায়েন্ট ও সার্ভার, নিজের ইনপুট-আউটপুট ছাড়া: যে বাইট এসেছে তা নেয়, আর পাঠানোর বাইট দেয় |
| [`core.x509`](library/core-x509.md) | X.509 সার্টিফিকেট: পড়া, আর বিশ্বস্ত root-এর সঙ্গে যাচাই করা |

## std: অপারেটিং সিস্টেম লাগে {#std-needs-an-operating-system}

| | |
|---|---|
| [`std.fs`](library/std-fs.md) | ফাইল ও ফোল্ডার: পুরো ফাইল পড়া ও লেখা, ফোল্ডার বানানো ও মোছা |
| [`std.path`](library/std-path.md) | লেখা হিসেবে ফাইলের পথ: জোড়া ও ভাঙা |
| [`std.io`](library/std-io.md) | ব্যবহারকারী যা টাইপ করেন তা পড়া (standard input), আর কনসোলকে প্রবাহ হিসেবে |
| [`std.env`](library/std-env.md) | Environment variable ও বর্তমান ফোল্ডার |
| [`std.process`](library/std-process.md) | চলমান প্রোগ্রাম: তার আর্গুমেন্ট, আর একটি এক্সিট কোড দিয়ে শেষ করা |
| [`std.command`](library/std-command.md) | অন্য প্রোগ্রাম চালু করা: আর্গুমেন্ট, ফোল্ডার, environment, ইনপুট ও আউটপুট, সময়সীমা |
| [`std.args`](library/std-args.md) | কমান্ড লাইন পড়া: `--verbose`, `-v` ও `--out file`-এর মতো অপশন, আর বাকি আর্গুমেন্ট |
| [`std.time`](library/std-time.md) | সময়: কোনো কাজে কত সময় লাগে মাপা, অপেক্ষা, তারিখ ও টাইম জোন |
| [`std.random`](library/std-random.md) | অপারেটিং সিস্টেম থেকে র‍্যান্ডম সংখ্যা: কি ও টোকেনের জন্যও ভালো, খেলার জন্যও |
| [`std.thread`](library/std-thread.md) | থ্রেড: এমন কাজ যা প্রোগ্রামের বাকি অংশের সঙ্গে একই সময়ে চলে |
| [`std.task`](library/std-task.md) | async ফাংশন চালানো: একটি থ্রেডে টাস্ক ও টাইমার |
| [`std.net`](library/std-net.md) | নেটওয়ার্কিং: TCP, UDP, লোকাল সকেট ও নাম খোঁজা |
| [`std.signal`](library/std-signal.md) | Ctrl+C বা সিস্টেমের থামার অনুরোধে পরিষ্কারভাবে থামা |
| [`std.http`](library/std-http.md) | HTTP/1.1: একটি ক্লায়েন্ট (`http://` ও `https://`) ও একটি সার্ভার |
| [`std.tls`](library/std-tls.md) | TCP-র ওপর TLS: একটি এনক্রিপ্ট করা, যাচাই করা সংযোগ, যেমন `https://` ব্যবহার করে |
| [`std.zip`](library/std-zip.md) | Zip আর্কাইভ: পড়া ও লেখা |
| [`std.term`](library/std-term.md) | টার্মিনাল: আউটপুট সেখানে যায় কি না, তার আকার, রং, আর পাসওয়ার্ড পড়া |
| [`std.test`](library/std-test.md) | `bnl test` যা বানায় তার অংশ: এটি প্রোগ্রামকে বলে কোন `@test` ফাংশন চালাতে হবে |

`string`, `List` ও `Map`-এর জন্য `import` লাগে না: দেখুন [বিল্ট-ইন](builtins.md)।
