# bnl test {#bnl-test}

`bnl test` প্রোগ্রামের `@test` ফাংশনগুলো চালায়, প্রতিটি নিজের প্রসেসে।

## রূপ {#form}

```
bnl test [name]
```

## উদাহরণ {#example}

```
bnl test
```

```
running 1 test
test main.addsNumbers ... ok

1 passed, 0 failed
```

## লক্ষ করুন {#notes}

- `bnl test name` শুধু সেই পরীক্ষাগুলো চালায় যাদের নামে `name` আছে।
- কোনো পরীক্ষা ব্যর্থ হলে এক্সিট কোড ১, CI-এর জন্য।

## আরও দেখুন {#see-also}

- [`@test`](../attributes/test.md)
- [bnl কমান্ড](../tools.md)
