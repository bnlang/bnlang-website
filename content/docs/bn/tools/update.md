# bnl update {#bnl-update}

`bnl update` প্যাকেজগুলোকে `bnl.toml`-এ অনুমোদিত নতুন সংস্করণে নেয়।

## রূপ {#form}

```
bnl update [name]
```

## উদাহরণ {#example}

```
bnl update
```

```
bnl: already the newest versions
```

## লক্ষ করুন {#notes}

- এটি `bnl.lock` আবার লেখে।
- `bnl update name` শুধু সেই প্যাকেজটি আপডেট করে।

## আরও দেখুন {#see-also}

- [`bnl add`](add.md)
- [`bnl fetch`](fetch.md)
- [bnl কমান্ড](../tools.md)
