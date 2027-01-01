# core.math {#coremath}

সংখ্যা: ছোট ও বড়, পরম মান, আর `f64`-এর ফাংশন যেমন `sqrt`, `pow`, `sin` ও `log`।

## উদাহরণ {#example}

```
আমদানি core.math

ফাংশন main() {
    লাইনলিখুন(math.sqrt(3.0 * 3.0 + 4.0 * 4.0))
    লাইনলিখুন(math.max(7, 12))
    লাইনলিখুন(math.abs(-5))
    লাইনলিখুন(math.pow(2.0, 10.0))
}
```

```
5.0
12
5
1024.0
```

## লক্ষ করুন {#notes}

- Bnlang-এ লেখা, তাই সবখানে চলে, মাইক্রোকন্ট্রোলারেও।
- `sqrt`, `floor`, `ceil`, `round` ও `trunc` নির্ভুল।

## আরও দেখুন {#see-also}

- [সংখ্যা](../builtins/numbers.md)
- [সব মডিউল](../library.md)
