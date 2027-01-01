# @test {#test}

`@test` (বাংলা: `@পরীক্ষা`) একটি ফাংশনকে পরীক্ষা হিসেবে চিহ্নিত করে, যা `bnl test` চালায়।

## রূপ {#form}

```
@পরীক্ষা
ফাংশন name() { ... }
```

## উদাহরণ {#example}

```
ফাংশন add(a: int, b: int): int {
    ফেরত a + b
}

ফাংশন main() {
    লাইনলিখুন(add(2, 3))
}

@পরীক্ষা
ফাংশন addsNumbers() {
    assert(add(2, 3) == 5)
}
```

`bnl test`:

```
running 1 test
test main.addsNumbers ... ok

1 passed, 0 failed
```

## লক্ষ করুন {#notes}

- প্রতিটি পরীক্ষা নিজের প্রসেসে চলে, তাই একটি থেমে গেলে বাকিগুলো থামে না।
- একটি পরীক্ষা panic বা ত্রুটি ছাড়া ফিরলে পাস করে; এটি `!` ফেরত দিতে পারে।
- `bnl test name` শুধু সেই পরীক্ষাগুলো চালায় যাদের নামে `name` আছে।

## আরও দেখুন {#see-also}

- [`assert`](../globals/assert.md)
- [সব অ্যাট্রিবিউট](../attributes.md)
