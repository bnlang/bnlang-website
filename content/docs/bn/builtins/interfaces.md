# ইন্টারফেস: Display, Eq, Ord, Copy {#interfaces-display-eq-ord-copy}

বিল্ট-ইন ইন্টারফেস: একটি টাইপ কী করতে পারে।

## মেথড {#methods}

| | |
|---|---|
| `Display` | লেখা হিসেবে দেখানো যায় |
| `Eq` | `==`, `!=` |
| `Ord` | `<`, `<=`, `>`, `>=` |
| `Num` | `+`, `-`, `*`, `/`, `%` |
| `Copy` | সরানোর বদলে কপি হয় |
| `Send` | অন্য থ্রেডে যেতে পারে |

## উদাহরণ {#example}

```
গঠন Money {
    taka: int
}

প্রয়োগ Display জন্য Money {
    ফাংশন format(নিজ, out: &পরিবর্তনশীল string) {
        out.যোগ("৳{নিজ.taka}")
    }
}

ফাংশন largest[T: Ord](a: T, b: T): T {
    যদি a > b { ফেরত a }
    ফেরত b
}

ফাংশন main() {
    লাইনলিখুন(Money { taka: 250 })
    লাইনলিখুন(largest(3, 9))
    লাইনলিখুন(largest('a', 'z'))
    লাইনলিখুন(Money { taka: 5 } == Money { taka: 5 })
}
```

```
৳250
9
z
true
```

## লক্ষ করুন {#notes}

- প্রতিটি টাইপের `Display` আছে; `implement Display for T` আপনার নিজের রূপ দেয়।
- স্ট্রাক্ট ও এনাম `Eq` পায় যখন তাদের সব অংশের তা থাকে।
- এগুলো সীমা হিসেবে ব্যবহার হয়: `function largest[T: Ord](a: T, b: T): T`।

## আরও দেখুন {#see-also}

- [`interface`](../keywords/interface.md)
- [`implement`](../keywords/implement.md)
- [সব বিল্ট-ইন](../builtins.md)
