# Globals

Functions every program has, without an `import`.

| English | Bangla | |
|---|---|---|
| [`print`](globals/print.md) | `লিখুন` | writes a value, without a line break |
| [`println`](globals/println.md) | `লাইনলিখুন` | writes a value, then a line break |
| [`eprint`](globals/eprint.md) | `ত্রুটিলিখুন` | writes a value to standard error, without a line break |
| [`eprintln`](globals/eprintln.md) | `ত্রুটিলাইনলিখুন` | writes a value to standard error, then a line break |
| [`printInt`](globals/printint.md) | | writes a whole number (`i64`) |
| [`flush`](globals/flush.md) | `খালিকরুন` | sends what was written so far, now |
| [`error`](globals/error.md) | `ব্যর্থ` | ends a function with an error |
| [`panic`](globals/panic.md) | `আতঙ্ক` | stops the program at once |
| [`assert`](globals/assert.md) | `নিশ্চিতকরুন` | stops the program if a condition is false, saying where |

Printing to standard output is kept and sent in large parts when it goes to a file or pipe; see [`flush`](globals/flush.md).
