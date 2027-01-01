# মালিকানা ও ধার {#ownership-and-borrowing}

প্রতিটি মানের একজন **মালিক** থাকে, আর মালিক চলে গেলে মানটি মুক্ত হয়। অন্যরা `&` দিয়ে এটি **ধার** নিতে পারে, নিয়ে না নিয়ে।

## ধার নেওয়া ও সরানো {#borrowing-and-moving}

`shout(&name)` `name` ধার নেয়, তাই এটি পরেও ব্যবহার করা যায়। `let other = name` এটিকে **সরায়**: এখন `other` মালিক।

```
ফাংশন shout(text: &str): string {
    ফেরত string.থেকে("{text}!")
}

ফাংশন main() {
    ধরি name = string.থেকে("Mina")
    লাইনলিখুন(shout(&name))
    লাইনলিখুন(name)

    ধরি other = name
    লাইনলিখুন(other)
}
```

```
Mina!
Mina
Mina
```

## সরানোর পরে ব্যবহার {#used-after-a-move}

সরানোর পরে একটি মান ব্যবহার করলে তা কম্পাইলের সময়েই ধরা পড়ে:

```
ফাংশন main() {
    ধরি name = string.থেকে("Mina")
    ধরি other = name
    লাইনলিখুন(name)
}
```

```
error: `name` is used after it was moved
 --> main.bnl:4:13
  |
3 |     let other = name
  |                 ---- moved here
4 |     println(name)
  |             ^^^^ used here after the move
  = note: `string` is not Copy, so using it moves it
  = help: to keep using `name`, move a copy of it: `name.copy()`
```

## বদলানোর জন্য ধার {#borrowing-to-change}

`&mut` একটি মান বদলানোর জন্য ধার দেয়।

```
ফাংশন addItem(list: &পরিবর্তনশীল তালিকা[&str], item: &str) {
    list.যোগ(item)
}

ফাংশন main() {
    চলক shopping: তালিকা[&str] = []
    addItem(&পরিবর্তনশীল shopping, "rice")
    addItem(&পরিবর্তনশীল shopping, "lentils")
    লাইনলিখুন(shopping)
}
```

```
[rice, lentils]
```

## অনুশীলনী {#exercises}

1. এমন একটি ফাংশন লিখুন যা `&List[int]` নেয় আর তার যোগফল দেয়, তারপর ফাংশনটি ডাকার পরে লিস্টটি প্রিন্ট করুন।
2. এমন একটি ফাংশন লিখুন যা `&mut List[int]` নেয় আর প্রতিটি আইটেম দ্বিগুণ করে।

এরপর: মডিউল ও প্যাকেজ, যাতে একটি প্রোগ্রাম কয়েকটি ফাইলে ভাগ করা যায়।
