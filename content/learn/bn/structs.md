# স্ট্রাক্ট {#structs}

একটি **স্ট্রাক্ট** (struct) সম্পর্কিত মানগুলো এক নামে একসঙ্গে রাখে, তাদের নিয়ে কাজ করা **মেথড** সহ।

## ফিল্ড ও মেথড {#fields-and-methods}

`self` হলো সেই মান যার ওপর মেথড ডাকা হয়। যে মেথড এটি বদলায় তা নেয় `mut self`, আর ভেরিয়েবলটি একটি `var`।

```
গঠন Student {
    name: &str
    marks: int

    ফাংশন passed(নিজ): bool {
        ফেরত নিজ.marks >= 40
    }

    ফাংশন addBonus(পরিবর্তনশীল নিজ, points: int) {
        নিজ.marks += points
    }
}

ফাংশন main() {
    চলক s = Student { name: "Rina", marks: 38 }
    লাইনলিখুন(s)
    লাইনলিখুন(s.passed())
    s.addBonus(5)
    লাইনলিখুন("{s.name}: {s.marks}, passed: {s.passed()}")
}
```

```
Student { name: Rina, marks: 38 }
মিথ্যা
Rina: 43, passed: সত্য
```

## অনুশীলনী {#exercises}

1. `width` ও `height` নিয়ে একটি `Rectangle` স্ট্রাক্ট বানান, আর একটি `area()` মেথড।
2. একটি `scale(mut self, by: f64)` মেথড যোগ করুন যা এটিকে বড় করে।

এরপর: এনাম, এমন মানের জন্য যা কয়েক রকমের একটি।
