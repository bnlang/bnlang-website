# core.hash {#corehash}

হ্যাশ মান: একটি মান থেকে হিসাব করা সংখ্যা, সমান মানের জন্য একই। `Map` এগুলো ব্যবহার করে।

## উদাহরণ {#example}

```
আমদানি core.hash
আমদানি core.hash { Hash }

গঠন Point {
    x: int
    y: int
}

প্রয়োগ Hash জন্য Point {
    ফাংশন hash(নিজ): u64 {
        ফেরত hash.combine(hash.hashNumber(নিজ.x যেমন u64), hash.hashNumber(নিজ.y যেমন u64))
    }
}

ফাংশন main() {
    ধরি a = Point { x: 1, y: 2 }
    ধরি b = Point { x: 1, y: 2 }
    লাইনলিখুন(a.hash() == b.hash())
    লাইনলিখুন(hash.hashBytes("rice".bytes()) == hash.hashBytes("rice".bytes()))
}
```

```
true
true
```

## লক্ষ করুন {#notes}

- সংখ্যা, `bool`, `char` ও লেখার `Hash` আছে; `Map`-এর চাবির জন্য কম্পাইলার স্ট্রাক্ট ও এনামের জন্য এটি বানায়।
- কোন ফিল্ড গণ্য হবে বেছে নিতে নিজে implement করুন; `combine` দুটি হ্যাশ জোড়ে।

## আরও দেখুন {#see-also}

- [`Map`](../builtins/map.md)
- [সব মডিউল](../library.md)
