# bnl new {#bnl-new}

`bnl new` একটি নতুন প্রোগ্রাম বানায়: `bnl.toml` ও শুরু করার জন্য একটি `main.bnl` সহ একটি ফোল্ডার।

## রূপ {#form}

```
bnl new <name>
```

## উদাহরণ {#example}

```
bnl new hello
```

```
made hello: bnl.toml, main.bnl, .gitignore

    cd hello
    bnl run
    bnl test
```

এটি যে `main.bnl` লেখে:

```text
// hello: `bnl run` runs it, `bnl test` runs its tests, `bnl build` makes hello.exe.

function main() {
    println("Hello from hello!")
    println("2 + 3 = {add(2, 3)}")
}

function add(a: i32, b: i32): i32 {
    return a + b
}

@test
function addsNumbers() {
    assert(add(2, 3) == 5)
    assert(add(-1, 1) == 0)
}
```

## লক্ষ করুন {#notes}

- `bnl.toml`-এ থাকে প্রোগ্রামের নাম, সংস্করণ ও প্যাকেজ।
- একটি `.gitignore` বিল্ড করা ফাইলগুলো git-এর বাইরে রাখে।

## আরও দেখুন {#see-also}

- [`bnl run`](run.md)
- [`bnl test`](test.md)
- [bnl কমান্ড](../tools.md)
