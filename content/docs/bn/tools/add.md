# bnl add {#bnl-add}

`bnl add` প্রোগ্রামের `bnl.toml`-এ একটি প্যাকেজ যোগ করে।

## রূপ {#form}

```
bnl add <url>[@version]
bnl add <folder>
```

## উদাহরণ {#example}

```
bnl add https://github.com/bnlang/postgres
bnl add https://github.com/bnlang/postgres@0.2.0
bnl add ../packages/rp
```

তারপর `bnl.toml`-এর `[dependencies]`-এ এটি থাকে:

```toml
[dependencies]
rp = { path = "../packages/rp" }
```

## লক্ষ করুন {#notes}

- সংস্করণ না দিলে এটি নতুনটি নেয়।
- প্যাকেজের নাম আসে তার নিজের `bnl.toml` থেকে; `bnl add name --git URL` অন্য একটি নাম ব্যবহার করে।
- `bnl.lock` ঠিক কোন সংস্করণ তা লিখে রাখে।

## আরও দেখুন {#see-also}

- [`bnl update`](update.md)
- [`bnl fetch`](fetch.md)
- [প্যাকেজ](../guides/packages.md)
- [bnl কমান্ড](../tools.md)
