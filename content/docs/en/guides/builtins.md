# Built-ins

What every program has without writing it: the types, the prelude (no `import` needed), the
built-in interfaces and methods, and the library modules to import.

## Types

| Type | | Size |
|---|---|---|
| `i8` `i16` `i32` `i64` `i128` | whole numbers with a sign | 8 to 128 bits |
| `u8` `u16` `u32` `u64` `u128` | whole numbers from 0 | 8 to 128 bits |
| `isize` `usize` | whole numbers the size of an address: positions, lengths | 64 bits on 64-bit systems, 32 on 32-bit |
| `f32` `f64` | floating point | 32, 64 bits |
| `bool` | `true` or `false` | 1 byte |
| `char` | one Unicode character: `'a'`, `'ক'` | 32 bits |
| `str` | text (UTF-8), always used through a reference: `&str` | |
| `never` | for functions that never return | |

Shorter names: `int` is `isize`, `uint` is `usize`, `byte` is `u8`, `float` is `f64`.

A number takes the type its use needs (`let x: u8 = 200`, `f(5)` where `f` wants an `i64`).
With nothing to fit, a whole number is an `int` and a number with a point an `f64`.

### Made from other types

| Written | | Example |
|---|---|---|
| `[N]T` | an array: N values, a fixed number | `[4]i32`, `[0; 4]` |
| `[]T` | a slice: part of an array or list, used as `&[]T` | `&a[1..3]`, `list.items()` |
| `&T` / `&mut T` | a reference: borrowing to read / to change | `&name`, `&mut count` |
| `*const T` / `*mut T` | a raw pointer (`unsafe` to use) | `a.ptr()` |
| `T?` | a `T`, or `null` | `User?` |
| `T!` | a `T`, or an `Error` | `string!` |
| `T!E` | a `T`, or an error of type `E` | `i32!ParseError` |
| `!` | nothing, or an `Error` | `function save(): !` |
| `function(A, B): R` | a function or closure | `function(i32): i32` |
| `Future[T]` | what calling an `async function` gives | |

## Built-in methods

| On | Method | |
|---|---|---|
| arrays, slices | `len()` | how many items |
| arrays, slices | `ptr()` | the first item's address (a raw pointer) |
| `&str` | `len()` | its length in bytes |
| `&str` | `bytes()` | its UTF-8 bytes (`&[]u8`) |
| raw pointers | `add(n)` | the address n items further |
| integers | `wrappingAdd(x)`, `wrappingSub(x)`, `wrappingMul(x)` | arithmetic that wraps around instead of stopping |

`&str` compares with `== != < <= > >=` (byte by byte, which is Unicode order). Structs,
enums and arrays compare with `==` and `!=`, part by part, when all their parts do (not a
type that owns memory, as `List`).

### Text methods

On `&str` and `string`, in every program (the functions of `core.text`):

| Method | |
|---|---|
| `s.trim()`, `s.trimStart()`, `s.trimEnd()` | without spaces at the ends |
| `s.split(",")`, `s.lines()`, `s.words()` | the parts, as `List[&str]` |
| `s.contains(part)`, `s.startsWith(part)`, `s.endsWith(part)` | whether the text has it |
| `s.find(part)`, `s.findLast(part)` | its byte position, or `null` |
| `s.count(part)` | how many times it is there |
| `s.replace(from, to)`, `s.repeat(n)`, `s.toLower()`, `s.toUpper()` | a new `string` |
| `s.parseInt()`, `s.parseFloat()` | the number, or `null` |
| `s.chars()`, `s.charCount()` | its characters, how many |
| `s.isAt(i, part)` | whether `part` is at byte position i |

```
for field in line.split(",") { println(field.trim()) }
let age = input.trim().parseInt().or(0)
```

Ranges of text count bytes and must start and end between characters: `&s[0..3]`.

## The prelude

Every program has these, without an `import`.

### Printing and stopping

| English | Bangla | |
|---|---|---|
| `print(value)` | `লিখুন` | writes a value to the console |
| `println(value)` | `লাইনলিখুন` | writes a value and a line break |
| `eprint(value)` | `ত্রুটিলিখুন` | writes to standard error |
| `eprintln(value)` | `ত্রুটিলাইনলিখুন` | writes to standard error, with a line break |
| `printInt(n)` | | writes a whole number (`i64`) |
| `flush()` | `খালিকরুন` | sends what was written so far (output to a file or pipe is kept and sent in large parts; to the console at once) |
| `error(value)` | `ব্যর্থ` | in `return error(...)`: fail with this error; text makes an `Error` |
| `panic(message)` | `আতঙ্ক` | stops the program: `panic: message`, exit code 101 |
| `assert(condition)` | `নিশ্চিতকরুন` | stops the program if the condition is false, saying where |

Text is written as it is; any other value as `"{value}"` shows it: `println(n)`,
`println(point)`, `println("x = {x}")`. Every type can be shown
([syntax.md](syntax.md#printing-values)).

`println(text)` writes the text directly, without making a copy of it.

### string

Text that can grow; owns its memory.

| English | Bangla | |
|---|---|---|
| `string.new()` | `নতুন` | an empty string |
| `string.from(text)` | `থেকে` | a string with this text |
| `string.withCapacity(n)` | | empty, with room for n bytes |
| `string.fromBytes(list)` | | from UTF-8 bytes, or `null` if they are not UTF-8 |
| `s.text()` | `লেখা` | its text, as `&str` |
| `s.len()` | `দৈর্ঘ্য` | its length in bytes |
| `s.isEmpty()` | `খালি` | whether it is empty |
| `s.push(text)` | `যোগ` | adds text at the end |
| `s.pushChar(c)`, `s.pushByte(b)` | | adds a character, a byte |
| `s.add(value)` | | adds any value with `Display` |
| `s.bytes()` | | its UTF-8 bytes |
| `s.clear()` | `পরিষ্কার` | empties it |
| `s.truncate(n)` | | keeps the first n bytes |
| `s.copy()` | `অনুলিপি` | a second string with the same text |
| `s.free()` | | gives its memory back now |

`"..."` text works where a `string` is wanted (it is copied), and `s == "text"` compares.

### Errors

`Error` (`ত্রুটি`) is the error of `T!`:

| | |
|---|---|
| `Error.new(message)` (`নতুন`) | an error with a message (kind `Other`) |
| `Error.of(kind, message)` | an error with a kind: `Error.of(ErrorKind.TimedOut, "no answer")` |
| `err.message` (`বার্তা`) | the message, for people |
| `err.kind` | the kind, for code |
| `err.is(kind)` | whether it is of this kind |
| `f().context(text)` | on a `T!`: if it failed, the same error with its message after `text: ` |
| `"{err}"`, `println(err)` | the message |

`ErrorKind`: `Other`, `NotFound`, `PermissionDenied`, `AlreadyExists`, `InvalidInput`,
`InvalidData`, `UnexpectedEnd`, `TimedOut`, `Interrupted`, `WouldBlock`, `ConnectionRefused`,
`ConnectionReset`, `ConnectionAborted`, `NotConnected`, `AddressInUse`,
`AddressNotAvailable`, `BrokenPipe`, `HostNotFound`, `NetworkUnreachable`, `Unsupported`.

```
let text = fs.readFile(path) or err {
    if err.is(ErrorKind.NotFound) { return defaults() }
    return error(err)
}
```

When `main` returns an error, the program prints it with where it was made (`return error`) and
each `?` that passed it up, and exits with code 1.

### Interfaces

| Interface | Means | Has it |
|---|---|---|
| `Display` | can be shown as text: `function format(self, out: &mut string)` | every type: `implement Display for ...` gives your own form; without one the compiler makes it |
| `Eq` | `==`, `!=` | numbers, `char`, `bool`, text, and structs, enums and arrays made of them |
| `Ord` | `<`, `<=`, `>`, `>=` | numbers, `char` |
| `Num` | `+`, `-`, `*`, `/`, `%` | numbers |
| `Copy` | copied instead of moved ([memory.md](memory.md#copying)) | numbers, `bool`, `char`, references, structs and enums of Copy fields |
| `Send` | may go to another thread | most types; not references or `shared` |

They are used as bounds: `function max[T: Ord](a: T, b: T): T`.

## Lists and maps

Import them: `import alloc.list { List }`, `import alloc.map { Map }`. Both clean up their
items when they go away.

### List (`তালিকা`)

| English | Bangla | |
|---|---|---|
| `List.new()` | `নতুন` | an empty list |
| `list.push(x)` | `যোগ` | adds at the end |
| `list.pop()` | `শেষগ্রহণ` | takes the last one off (`null` if empty) |
| `list.at(i)` | `ঘরে` | the item at i (stops the program if i is past the end) |
| `list.get(i)` | `গ্রহণ` | the item at i, or `null` |
| `list.set(i, x)` | `রাখুন` | replaces the item at i |
| `list.insert(i, x)` | `সংযোজন` | puts x at i, moving the rest along |
| `list.remove(i)` | `মুছুন` | takes the item at i out |
| `list.first()`, `list.last()` | | the first, the last item, or `null` |
| `list.len()` | `দৈর্ঘ্য` | how many items |
| `list.isEmpty()` | `খালি` | whether it has none |
| `list.items()` | `উপাদান` | all items, as a slice: `for x in list.items()` |
| `list.itemsMut()` | | all items, to change them |
| `list.pushAll(slice)` | | adds every item of a slice |
| `list.sort()` | `সাজান` | puts the items in order, smallest first (items that have `<`) |
| `list.sortBy((a, b) => a.age < b.age)` | | puts the items in this order |
| `list.contains(&x)` | `আছে` | whether an item is equal to x (items that have `==`) |
| `list.indexOf(&x)` | `অবস্থান` | the position of the first item equal to x, or `null` |
| `list.reverse()` | `উল্টান` | the items in the opposite order |
| `list.clear()` | `পরিষ্কার` | removes all items |
| `list.truncate(n)` | | keeps the first n |
| `list.free()` | | gives its memory back now |

### Map (`অভিধান`)

| English | Bangla | |
|---|---|---|
| `Map.new()` | `নতুন` | an empty map |
| `map.set(key, value)` | `রাখুন` | sets the value for a key |
| `map.get(key)` | `গ্রহণ` | the value, or `null` |
| `map.getOr(key, default)` | | the value, or `default` |
| `map.at(key)` | `ঘরে` | the value (stops the program if the key is not there) |
| `map.has(key)` | `আছে` | whether the key is there |
| `map.remove(key)` | `মুছুন` | takes the key out; its value, or `null` |
| `map.keys()` | `চাবিগুলো` | all keys |
| `map.values()` | `মানগুলো` | all values |
| `map.each((k, v) => ...)` | | visits every key and value |
| `map.len()`, `map.isEmpty()`, `map.clear()`, `map.free()` | | |

Keys: numbers, `char`, `bool`, text, and structs and enums made of them (their `Hash` and
`==` are made by the compiler; `implement Hash for Key { ... }` gives your own).

## The library

Import what you need: `import std.fs`, `import core.text { trim }`.

### core: works everywhere, microcontrollers too

| Module | |
|---|---|
| `core.text` | text: `split`, `trim`, `find`, `replace`, `lines`, `chars`, `parseInt`, `parseFloat`, `toUpper`, ... |
| `core.math` | `min`, `max`, `abs`, `sqrt`, `pow`, `sin`, `cos`, `log`, `PI`, ... |
| `core.float` | numbers to text and back, exactly |
| `core.json` | reading and writing JSON |
| `core.regex` | regular expressions (always linear time) |
| `core.compress` | DEFLATE, gzip, zlib |
| `core.tar` | tar archives |
| `core.io` | `Reader`, `Writer`, buffered reading and writing |
| `core.bytes` | byte order, comparing, `Buffer` |
| `core.encoding` | hex and base64 |
| `core.bits` | bit operations |
| `core.hash` | hash values (what `Map` uses) |
| `core.mem` | sizes of types, raw memory |
| `core.atomic` | atomic integers, for threads |
| `core.future` | what `async` builds on |
| `core.crypto.*` | SHA-2, HMAC, HKDF, PBKDF2, AES-GCM, ChaCha20-Poly1305, X25519, ECDSA, RSA; SHA-1 and MD5 for old protocols |
| `core.x509`, `core.pem`, `core.asn1`, `core.keys` | certificates and keys |
| `core.tls` | the TLS protocol, without sockets |
| `core.cortexm` | ARM Cortex-M microcontrollers: interrupts, SysTick |

### alloc: needs a heap

| Module | |
|---|---|
| `alloc.string` | `string` (in the prelude) |
| `alloc.list` | `List` |
| `alloc.map` | `Map` |
| `alloc.box` | `Box`: one value on the heap |
| `alloc.shared` | `shared`: one value with several owners |
| `alloc.sort` | `sort`, `sortBy` |
| `alloc.iter` | iterators |

### std: needs an operating system

| Module | |
|---|---|
| `std.fs` | files and folders |
| `std.path` | file paths as text |
| `std.io` | reading what the user types |
| `std.env` | environment variables, the current folder |
| `std.process` | the command line, running programs, exiting |
| `std.command` | `Command`: running programs with pipes, input, timeouts |
| `std.args` | options and arguments |
| `std.time` | the clock, `Duration`, dates, time zones |
| `std.random` | random numbers from the system |
| `std.thread`, `std.sync` | threads, and sharing data between them |
| `std.task` | running `async` functions |
| `std.net` | TCP and UDP, local sockets (between programs), name lookups |
| `std.signal` | Ctrl+C and stop requests: `stopRequested`, `waitForStop`, `stopped` |
| `std.http`, `std.url` | HTTP clients and servers, URLs |
| `std.tls`, `std.certs` | TLS (HTTPS) connections, the system's certificates |
| `std.zip` | zip archives |
| `std.term` | the terminal: colors, size, passwords |
| `std.test` | what `bnl test` uses |
