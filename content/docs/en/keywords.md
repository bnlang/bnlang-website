# Keywords

Every keyword has an English and a Bangla spelling. Both are the same keyword, so a file
may use either, or mix them. Keywords cannot be used as names; everything else can.

## Declarations

| English | Bangla | |
|---|---|---|
| [`function`](keywords/function.md) | `ফাংশন` | a function |
| [`let`](keywords/let.md) | `ধরি` | a variable that cannot change |
| [`var`](keywords/var.md) | `চলক` | a variable that can change |
| [`const`](keywords/const.md) | `ধ্রুবক` | a constant, computed while compiling |
| [`static`](keywords/static.md) | `স্থির` | a variable of the whole program |
| [`struct`](keywords/struct.md) | `গঠন` | a type with named fields and methods |
| [`enum`](keywords/enum.md) | `গণন` | a type that is one of several variants |
| [`interface`](keywords/interface.md) | `ইন্টারফেস` | methods a type can have |
| [`implement`](keywords/implement.md) | `প্রয়োগ` | a type's methods for an interface |
| [`type`](keywords/type.md) | `প্রকার` | another name for a type |
| [`public`](keywords/public.md) | `প্রকাশ্য` | visible to other files |
| [`import`](keywords/import.md) | `আমদানি` | use another module |
| [`extern`](keywords/extern.md) | `বাহ্যিক` | a function written in C, or one C can call |
| [`async`](keywords/async.md) | `অসমলয়` | a function that can wait without blocking |

## Control flow

| English | Bangla | |
|---|---|---|
| [`if`](keywords/if.md) | `যদি` | a condition |
| [`else`](keywords/else.md) | `নাহলে` | the other branch of `if` |
| [`match`](keywords/match.md) | `মিল` | choose by the shape of a value |
| [`for`](keywords/for.md) | `প্রতি` | a loop over a range or items |
| [`in`](keywords/in.md) | `মধ্যে` | in `for x in items` |
| [`while`](keywords/while.md) | `যতক্ষণ` | a loop while a condition holds |
| [`break`](keywords/break.md) | `থামুন` | leave the loop |
| [`continue`](keywords/continue.md) | `চলুন` | go on with the next round of the loop |
| [`return`](keywords/return.md) | `ফেরত` | return from the function |
| [`await`](keywords/await.md) | `অপেক্ষা` | wait for an async function's result |
| [`or`](keywords/or.md) | `অথবা` | handle an error or a `null` here |

## Values

| English | Bangla | |
|---|---|---|
| [`true`](keywords/true.md) | `সত্য` | the `bool` value true |
| [`false`](keywords/false.md) | `মিথ্যা` | the `bool` value false |
| [`null`](keywords/null.md) | `নাল` | no value, for a `T?` |
| [`self`](keywords/self.md) | `নিজ` | the value a method is called on |
| [`Self`](keywords/self-type.md) | `নিজধরন` | the type a method belongs to |

## Others

| English | Bangla | |
|---|---|---|
| [`mut`](keywords/mut.md) | `পরিবর্তনশীল` | may change: `&mut x`, `mut self` |
| [`move`](keywords/move.md) | `সরান` | take ownership: `move self`, `move () => ...` |
| [`unsafe`](keywords/unsafe.md) | `অনিরাপদ` | code the compiler cannot check |
| [`as`](keywords/as.md) | `যেমন` | convert a number, or rename an import |

`for` has a second Bangla spelling, `জন্য`, in `implement Show for Point`. `super` (`উপরের`)
and `where` (`যেখানে`) are kept for later.
