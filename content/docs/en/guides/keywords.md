# Keywords

Every keyword has an English and a Bangla spelling. Both are the same keyword: the compiler
turns them into the same token, so a file may use either, or mix them. Error messages show
each file's own spelling.

Keywords cannot be used as names. Everything else can: the names of types (`i32`, `string`),
of functions (`print`) and of attributes (`test`) are ordinary names.

## Declarations

| English | Bangla | Meaning |
|---|---|---|
| `function` | `ফাংশন` | a function: `function add(a: i32, b: i32): i32 { ... }` |
| `let` | `ধরি` | a variable that cannot change: `let name = "Mina"` |
| `var` | `চলক` | a variable that can change: `var count = 0` |
| `const` | `ধ্রুবক` | a constant, computed while compiling: `const SIZE = 64` |
| `static` | `স্থির` | a variable of the whole program (using it is `unsafe`) |
| `struct` | `গঠন` | a type with named fields and methods |
| `enum` | `গণন` | a type that is one of several variants |
| `interface` | `ইন্টারফেস` | methods a type can have |
| `implement` | `প্রয়োগ` | a type's methods for an interface: `implement Show for Point { ... }` |
| `type` | `প্রকার` | another name for a type: `type Table = Map[string, u32]` |
| `public` | `প্রকাশ্য` | visible to other files |
| `import` | `আমদানি` | use another module: `import std.fs` |
| `extern` | `বাহ্যিক` | a function written in C, or one C can call: `extern "C" function ...`; in WebAssembly, the page's or one the page calls: `extern "js" function ...` |
| `async` | `অসমলয়` | a function that can wait without blocking: `async function fetch() { ... }` |

## Control flow

| English | Bangla | Meaning |
|---|---|---|
| `if` | `যদি` | a condition: `if x > 0 { ... }` |
| `else` | `নাহলে` | the other branch: `} else { ... }` |
| `match` | `মিল` | choose by the shape of a value: `match shape { .Circle(r) => ... }` |
| `for` | `প্রতি` | a loop over a range or items: `for i in 0..10 { ... }`, `for x in list { ... }` |
| `for` | `জন্য` | in `implement Show for Point`: the type the methods are for |
| `in` | `মধ্যে` | in `for x in items` |
| `while` | `যতক্ষণ` | a loop while a condition holds: `while n > 0 { ... }` |
| `break` | `থামুন` | leave the loop |
| `continue` | `চলুন` | go on with the next round of the loop |
| `return` | `ফেরত` | return from the function |
| `await` | `অপেক্ষা` | wait for an async function's result: `let page = await fetch(url)` |

`for` has two Bangla words: `প্রতি` for loops ("for each") and `জন্য` in `implement ... for`
("for this type"). In English both are `for`.

## Errors

| English | Bangla | Meaning |
|---|---|---|
| `or` | `অথবা` | handle an error here: `let n = parse(s) or err { 0 }` (a keyword only before `{` or `name {`) |

`x?` passes an error (or null) up and `return error(...)` fails: they need no keyword.

## Values

| English | Bangla | Meaning |
|---|---|---|
| `true` | `সত্য` | the `bool` value true |
| `false` | `মিথ্যা` | the `bool` value false |
| `null` | `নাল` | no value, for a `T?` |
| `self` | `নিজ` | the value a method is called on |
| `Self` | `নিজধরন` | the type a method belongs to |

## Ownership and safety

| English | Bangla | Meaning |
|---|---|---|
| `mut` | `পরিবর্তনশীল` | may change: `&mut x`, `mut self` |
| `move` | `সরান` | take ownership: `move self`, `move () => ...` (a closure that keeps what it uses) |
| `unsafe` | `অনিরাপদ` | code the compiler cannot check: raw pointers, statics |
| `as` | `যেমন` | convert a number (`x as i64`), or rename an import (`import std.fs as files`) |

## Reserved

| English | Bangla | Meaning |
|---|---|---|
| `super` | `উপরের` | reserved for later |
| `where` | `যেখানে` | reserved for later |

## Translating a file

`bnl translate` writes a file with its keywords and the library's names in the other language:

```
bnl translate --to bn main.bnl        # prints main.bnl in Bangla
bnl translate --to en src --write     # changes every .bnl file in src to English
```

Only keywords, attributes (`@test`: `@পরীক্ষা`) and the names of the library that have a Bangla name (`println`, `List`,
`list.push`, `fs.readFile`, ...) change. Your own names, strings and comments stay as they are,
and so does the layout. A method changes only where it is the library's: `names.push(x)` on a
`List` becomes `names.যোগ(x)`, while `push` of your own type stays. A name of your file is never
taken: with your own `লাইনলিখুন`, `println` stays `println` (bnl says so). A file with errors gets
its keywords translated only.

An import of a name also brings its other name: `import std.fs { readFile }` makes
`ফাইলপড়ুন` usable too.

## Numbers in Bangla digits

Numbers may be written with Bangla digits: `ধরি n = ৪২` is `let n = 42`. One number uses one
kind of digit: `4২` is an error.

## Other words with a meaning

These are not keywords, but have a fixed meaning where they appear:

| Word | Where | Meaning |
|---|---|---|
| `_` | patterns | any value, not named: `.Circle(_) => ...`, `_ => ...` |
| `main` | a function | where the program starts |
| `@name` | before a declaration | an attribute: `@test` (`@পরীক্ষা`), `@alias("...")` (`@অপরনাম`) (see [syntax.md](syntax.md#attributes)) |
| `int`, `uint`, `byte`, `float` | types | `isize`, `usize`, `u8`, `f64` (see [builtins.md](builtins.md#types)) |
| `never` | a return type | the function never returns (`panic`, `process.exit`) |

## Examples

The same program, in English and in Bangla:

```
function main() {
    let names = ["Mina", "Raju"]
    for i in 0..names.len() {
        if names[i] == "Mina" {
            println("found at {i}")
            break
        }
    }
}
```

```
ফাংশন main() {
    ধরি নামগুলো = ["মিনা", "রাজু"]
    প্রতি i মধ্যে 0..নামগুলো.len() {
        যদি নামগুলো[i] == "মিনা" {
            লাইনলিখুন("পাওয়া গেছে {i}")
            থামুন
        }
    }
}
```
