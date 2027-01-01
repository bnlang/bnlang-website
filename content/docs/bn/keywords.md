# কি-ওয়ার্ড {#keywords}

প্রতিটি কি-ওয়ার্ডের (keyword) একটি ইংরেজি আর একটি বাংলা বানান আছে। দুটোই একই কি-ওয়ার্ড, তাই একটি ফাইলে
যেকোনোটি, বা দুটো মিলিয়েও, লেখা যায়। কি-ওয়ার্ড নাম হিসেবে ব্যবহার করা যায় না; বাকি সবকিছু যায়।

## ঘোষণা {#declarations}

| ইংরেজি | বাংলা | |
|---|---|---|
| [`function`](keywords/function.md) | `ফাংশন` | একটি ফাংশন (function) |
| [`let`](keywords/let.md) | `ধরি` | এমন একটি ভেরিয়েবল (variable) যা বদলাতে পারে না |
| [`var`](keywords/var.md) | `চলক` | এমন একটি ভেরিয়েবল যা বদলাতে পারে |
| [`const`](keywords/const.md) | `ধ্রুবক` | একটি ধ্রুবক, কম্পাইলের সময়েই হিসাব করা |
| [`static`](keywords/static.md) | `স্থির` | পুরো প্রোগ্রামের (program) একটি ভেরিয়েবল |
| [`struct`](keywords/struct.md) | `গঠন` | নাম দেওয়া ফিল্ড (field) আর মেথডসহ (method) একটি টাইপ (type) |
| [`enum`](keywords/enum.md) | `গণন` | এমন একটি টাইপ যা কয়েকটি ভ্যারিয়েন্টের যেকোনো একটি |
| [`interface`](keywords/interface.md) | `ইন্টারফেস` | একটি টাইপের যেসব মেথড থাকতে পারে |
| [`implement`](keywords/implement.md) | `প্রয়োগ` | একটি ইন্টারফেসের (interface) জন্য একটি টাইপের মেথড |
| [`type`](keywords/type.md) | `প্রকার` | একটি টাইপের আরেকটি নাম |
| [`public`](keywords/public.md) | `প্রকাশ্য` | অন্য ফাইল থেকে দেখা যায় |
| [`import`](keywords/import.md) | `আমদানি` | আরেকটি মডিউল (module) ব্যবহার করা |
| [`extern`](keywords/extern.md) | `বাহ্যিক` | C-তে লেখা একটি ফাংশন, বা এমন একটি যাকে C ডাকতে পারে |
| [`async`](keywords/async.md) | `অসমলয়` | এমন একটি ফাংশন যা আটকে না রেখে অপেক্ষা করতে পারে |

## নিয়ন্ত্রণ প্রবাহ {#control-flow}

| ইংরেজি | বাংলা | |
|---|---|---|
| [`if`](keywords/if.md) | `যদি` | একটি শর্ত |
| [`else`](keywords/else.md) | `নাহলে` | `if`-এর অন্য শাখা |
| [`match`](keywords/match.md) | `মিল` | একটি মানের (value) আকার দেখে বেছে নেওয়া |
| [`for`](keywords/for.md) | `প্রতি` | একটি সীমা বা আইটেমগুলোর ওপর লুপ |
| [`in`](keywords/in.md) | `মধ্যে` | `for x in items`-এ |
| [`while`](keywords/while.md) | `যতক্ষণ` | একটি শর্ত সত্য থাকা পর্যন্ত লুপ |
| [`break`](keywords/break.md) | `থামুন` | লুপ থেকে বেরিয়ে যাওয়া |
| [`continue`](keywords/continue.md) | `চলুন` | লুপের পরের ধাপে চলে যাওয়া |
| [`return`](keywords/return.md) | `ফেরত` | ফাংশন থেকে ফিরে যাওয়া |
| [`await`](keywords/await.md) | `অপেক্ষা` | একটি async ফাংশনের ফলের জন্য অপেক্ষা করা |
| [`or`](keywords/or.md) | `অথবা` | একটি ত্রুটি (error) বা একটি `null` এখানেই সামলানো |

## মান {#values}

| ইংরেজি | বাংলা | |
|---|---|---|
| [`true`](keywords/true.md) | `সত্য` | `bool` মান সত্য |
| [`false`](keywords/false.md) | `মিথ্যা` | `bool` মান মিথ্যা |
| [`null`](keywords/null.md) | `নাল` | কোনো মান নেই, একটি `T?`-এর জন্য |
| [`self`](keywords/self.md) | `নিজ` | যে মানের ওপর একটি মেথড ডাকা হয় |
| [`Self`](keywords/self-type.md) | `নিজধরন` | যে টাইপের অংশ একটি মেথড |

## অন্যান্য {#others}

| ইংরেজি | বাংলা | |
|---|---|---|
| [`mut`](keywords/mut.md) | `পরিবর্তনশীল` | বদলাতে পারে: `&mut x`, `mut self` |
| [`move`](keywords/move.md) | `সরান` | মালিকানা (ownership) নেওয়া: `move self`, `move () => ...` |
| [`unsafe`](keywords/unsafe.md) | `অনিরাপদ` | এমন কোড যা কম্পাইলার (compiler) যাচাই করতে পারে না |
| [`as`](keywords/as.md) | `যেমন` | একটি সংখ্যা রূপান্তর করা, বা একটি import-এর নাম বদলানো |

`implement Show for Point`-এ `for`-এর দ্বিতীয় একটি বাংলা বানান আছে, `জন্য`। `super` (`উপরের`)
আর `where` (`যেখানে`) পরে ব্যবহারের জন্য রাখা আছে।
