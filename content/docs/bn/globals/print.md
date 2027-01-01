# লিখুন (print) {#print}

`print` (বাংলা: `লিখুন`) একটি মান লেখে, লাইন না ভেঙে।

## রূপ {#form}

```
print(value)
```

## উদাহরণ {#example}

```
ফাংশন main() {
    লিখুন("Loading")
    লিখুন("...")
    লিখুন(" done\n")
    লিখুন(42)
    লিখুন("\n")
}
```

```
Loading... done
42
```

## লক্ষ করুন {#notes}

- এটি যেকোনো মান নেয়, [`println`](println.md)-এর মতোই।

## আরও দেখুন {#see-also}

- [`println`](println.md)
- [`eprint`](eprint.md)
- [সব গ্লোবাল](../globals.md)
