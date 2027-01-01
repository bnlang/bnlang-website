# Learning to program in Bangla

Write a first program entirely in Bangla: keywords, the library's names, and numbers in
Bangla digits.

## What you get

- Every keyword has a Bangla spelling (`যদি`, `ফেরত`, `প্রতি`), and so does every name in the
  library (`লাইনলিখুন` for `println`).
- Numbers can be written in Bangla digits: `৮০` is `80`.
- Error messages point at the exact place and say how to fix it.
- `bnl translate` turns a file into English, or back into Bangla, so students can move between
  the two languages freely. One file may also mix both.

## Try it

```bnl
// প্রতিটি নম্বরের গ্রেড
ফাংশন গ্রেড(নম্বর: int): &str {
    যদি নম্বর >= ৮০ { ফেরত "A+" }
    যদি নম্বর >= ৬০ { ফেরত "B" }
    ফেরত "C"
}

ফাংশন main() {
    ধরি নম্বরগুলো = [৮৫, ৭২, ৫০]
    প্রতি নম্বর মধ্যে নম্বরগুলো {
        লাইনলিখুন("{নম্বর}: {গ্রেড(নম্বর)}")
    }
}
```

```bash
bnl translate --to en main.bnl
```

## Read more

- [Learn](/learn/): the language step by step.
- [Keywords](/docs/keywords/): every keyword in English and Bangla.
