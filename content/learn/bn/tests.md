# পরীক্ষা {#tests}

`@test` চিহ্ন দেওয়া একটি ফাংশন হলো একটি পরীক্ষা (test)। `bnl test` প্রতিটি পরীক্ষা আলাদা করে চালায়, আর কোনটি ব্যর্থ হলো তা বলে।

## পরীক্ষা লেখা {#writing-tests}

`assert` একটি শর্ত যাচাই করে।

```
ফাংশন add(a: int, b: int): int {
    ফেরত a + b
}

ফাংশন average(items: &[]int): int {
    চলক total = 0
    প্রতি n মধ্যে items { total += n }
    ফেরত total / items.len() যেমন int
}

ফাংশন main() {
    লাইনলিখুন(add(2, 3))
}

@পরীক্ষা
ফাংশন addsNumbers() {
    assert(add(2, 3) == 5)
    assert(add(-1, 1) == 0)
}

@পরীক্ষা
ফাংশন averagesMarks() {
    assert(average(&[70, 80, 90]) == 75)
}
```

```
bnl test
```

```
running 2 tests
test main.addsNumbers ... ok
test main.averagesMarks ... ok

2 passed, 0 failed
```

## একটি ব্যর্থ পরীক্ষা {#a-failing-test}

`averagesMarks` যদি `75` আশা করত, `bnl test` জায়গাটি বলে দিত:

```
running 2 tests
test main.addsNumbers ... ok
test main.averagesMarks ... FAILED
    panic: assert failed: main.bnl:23: average(&[70, 80, 90]) == 75

1 passed, 1 failed
```

## অনুশীলনী {#exercises}

1. অধ্যায় ৫-এর `max` ও `isPrime` ফাংশনের জন্য পরীক্ষা লিখুন।
2. ইচ্ছা করে একটি পরীক্ষা ব্যর্থ করুন, বার্তাটি পড়ুন, তারপর ঠিক করুন।

এরপর: থ্রেড, যাতে একসঙ্গে কয়েকটি কাজ করা যায়।
