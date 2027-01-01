# bnl fetch {#bnl-fetch}

`bnl fetch` প্রোগ্রামের প্যাকেজগুলো ডাউনলোড করে, যাতে পরে নেটওয়ার্ক ছাড়া বিল্ড করা যায়।

## রূপ {#form}

```
bnl fetch
```

## উদাহরণ {#example}

```
bnl fetch
```

```
bnl: 1 package ready
```

## লক্ষ করুন {#notes}

- তারপর `bnl build --offline` শুধু ডাউনলোড করা জিনিস ব্যবহার করে।
- `--locked` থামে যখন `bnl.lock` বদলাত, স্বয়ংক্রিয় বিল্ডের জন্য।

## আরও দেখুন {#see-also}

- [`bnl add`](add.md)
- [`bnl update`](update.md)
- [bnl কমান্ড](../tools.md)
