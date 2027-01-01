# Map {#map}

চাবি (key) দিয়ে খুঁজে পাওয়া মান।

## মেথড {#methods}

| | বাংলা | |
|---|---|---|
| `map[key] = value` |  | একটি মান রাখে |
| `map[key]` |  | মানটি, অথবা `null` |
| `map.set(key, value)` | `রাখুন` | একটি মান রাখে |
| `map.getOr(key, default)` |  | মানটি, অথবা `default` |
| `map.has(key)` | `আছে` | চাবিটি আছে কি না |
| `map.remove(key)` | `মুছুন` | চাবিটি বের করে |
| `map.keys()`, `map.values()` | `চাবিগুলো`, `মানগুলো` | সব চাবি, সব মান |
| `map.len()` |  | কয়টি চাবি |

## উদাহরণ {#example}

```
ফাংশন main() {
    চলক stock: অভিধান[&str, int] = [:]
    stock["rice"] = 40
    stock["lentils"] = 12
    stock.রাখুন("fish", 5)

    লাইনলিখুন(stock["rice"] অথবা { 0 })
    লাইনলিখুন(stock.getOr("salt", 0))
    লাইনলিখুন(stock.আছে("fish"))
    stock.মুছুন("fish")
    লাইনলিখুন("{stock.দৈর্ঘ্য()} items")
}
```

```
40
0
true
2 items
```

## লক্ষ করুন {#notes}

- যেখানে টাইপ `Map` বলে, সেখানে `[:]` একটি খালি ম্যাপ তৈরি করে; `["a": 1]` আইটেমসহ একটি।
- চাবি হতে পারে সংখ্যা, অক্ষর, `bool`, লেখা, আর এগুলো দিয়ে তৈরি স্ট্রাক্ট ও এনাম।

## আরও দেখুন {#see-also}

- [`List`](list.md)
- [`T?`](optional.md)
- [সব বিল্ট-ইন](../builtins.md)
