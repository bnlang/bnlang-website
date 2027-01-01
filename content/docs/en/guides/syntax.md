# Syntax

A guide to how Bnlang is written. Every keyword has a Bangla spelling too
([keywords.md](keywords.md)); the examples use English.

## Basics

```
// A line comment.
/* A block comment. /* They nest. */ */

function main() {
    println("Hello")       // a line break ends a statement: no `;`
    let a = 1; let b = 2   // `;` puts two statements on one line
}
```

A statement goes on to the next line when the line ends with an operator, `,`, `.`, `(`,
`[`, `{` or `=>`, or is inside `( )` or `[ ]`:

```
let total = price +
    tax
let p = Point.new(
    1, 2)
```

## Literals

```
42          1_000_000         ৪২              // whole numbers; `_` groups digits; Bangla digits
0xFF        0o17              0b1010_1010     // hexadecimal, octal, binary
42u8        255_u8            -128i8          // with a type
3.14        1e9               2.5e-3          // floating point (f64 unless the type says f32)
1.5f32
'a'         'ক'               '\n'            // char: one Unicode character
"text"      "line\n"          "tab\t|"        // strings
"name: {name}, next year {age + 1}"           // a value inside text
"{{braces}}"                                  // `{{` and `}}` are the braces themselves
r"C:\path\{no holes}"                          // raw: no escapes, no `{...}`
r#"raw with "quotes""#                         // raw, may contain `"`
true        false             null
```

Escapes: `\n` `\t` `\r` `\0` `\\` `\"` `\'` `\{` `\}` `\u{0985}`. A string may span several
lines; the line breaks are part of it.

Formats inside `{...}`:

```
"{price:.2}"     // 3.14        digits after the point
"{name:10}"      // "Mina      " width: text to the left, numbers to the right
"{name:>10}"     // `>` right, `<` left, `^` centered
"{n:05}"         // 00042       zeros
"{x:8.3}"        // "   3.142"
```

## Variables and constants

```
let name = "Mina"          // cannot change
var count = 0              // can change
count += 1
let big: i64 = 1 << 40     // with a type
const LIMIT = 100          // computed while compiling; any order at the top level
static CALLS: u32 = 0      // one for the whole program; read and written in `unsafe { }`
```

## Operators

| | |
|---|---|
| arithmetic | `+ - * / %` |
| comparison | `== != < <= > >=` |
| logic | `&& \|\| !` (`&&` and `\|\|` stop as soon as the answer is known) |
| bits | `& \| ^ << >>`, and `!` on an integer flips all its bits (`!0` is all ones) |
| assignment | `= += -= *= /= %= &= \|= ^= <<= >>=` |
| ranges | `a..b` (b not included), `a..=b` (b included) |
| conversion | `x as i64`, `c as u32`, `n as char` |
| references | `&x`, `&mut x`, `*r` |

An integer that goes past its type's range stops the program (a panic), in debug and release
builds alike. `x.wrappingAdd(y)`, `wrappingSub` and `wrappingMul` wrap around instead, for
code that wants it (hashes, checksums).

## Functions

```
function add(a: i32, b: i32): i32 {
    return a + b
}

function greet(name: &str) {              // returns nothing
    println("Hello, {name}")
}

function parse(text: &str): i32! { ... }  // returns an i32, or fails with an error
function find(id: i32): User? { ... }     // returns a User, or null
function check(n: i32): ! { ... }         // returns nothing, but may fail
function stop(): never { ... }            // never returns
```

`main` takes nothing and returns nothing, `i32` (the exit code), `!` or `i32!`.

## if, match

```
if x > 0 { println("positive") } else if x < 0 { println("negative") } else { println("zero") }
if (x > 0) { ... }                        // parentheses may be written; braces must

let sign = if x < 0 { -1 } else { 1 }     // `if` gives a value

let word = match n {                       // `match` gives a value too
    0 => "zero"
    1 | 2 | 3 => "small"                   // several values
    4..=9 => "medium"                      // a range
    x if x < 0 => "negative"               // a guard
    _ => "large"                           // anything else
}
```

A `match` must cover every possible value. In a condition, a name followed by `{` starts
the body, so write a struct value there in parentheses: `if same(p, (Point { x: 1, y: 2 })) { ... }`.

## Loops

```
for i in 0..10 { ... }          // 0 to 9
for i in 1..=10 { ... }         // 1 to 10
for (i in 0..10) { ... }        // with parentheses
for x in items { ... }          // each item of an array, slice or List
for i, x in items { ... }       // with its position
for x in &mut items { ... }     // items that can be changed (not Copy ones: change items[i])
for { ... }                     // until `break`
while n > 0 { n -= 1 }
while let line = next() { ... } // while `next()` gives a value (not null)

var i = 10                      // other steps: a `while`
while i > 0 {
    ...
    i -= 2
}
```

`break` leaves the loop; `continue` goes on with the next round. A loop's variable exists
only inside it.

## Structs

```
struct Point {
    x: i32
    y: i32

    function new(x: i32, y: i32): Point {    // no `self`: called as Point.new(1, 2)
        return Point { x, y }                 // `x` is short for `x: x`
    }

    function sum(self): i32 {                // reads the point
        return self.x + self.y
    }

    function moveBy(mut self, dx: i32) {     // changes the point
        self.x += dx
    }

    function into(move self): Pair { ... }   // takes the point (it is moved)
}

var p = Point.new(1, 2)
let q = Point { x: 3, y: 4 }
p.moveBy(5)
println("{p.x} {q.sum()}")
```

Fields and methods are private to their file unless marked `public`.

## Enums

```
enum Shape {
    Circle(radius: f64)
    Rect(w: f64, h: f64)
    Empty

    function area(self): f64 {
        return match self {
            .Circle(r) => 3.14 * r * r
            .Rect(w, h) => w * h
            .Empty => 0.0
        }
    }
}

enum Color { Red, Green, Blue }

let s = Shape.Circle(2.0)
let t: Shape = .Rect(1.0, 2.0)     // `.Variant` when the type is known
let c = Color.Blue
let n = Color.Blue as i64          // the variant's position: 2
```

Patterns can nest: `.Pair(.Number(a), .Number(b)) => a + b`.

## Errors and null

```
function findUser(id: i32): User? {
    if id <= 0 { return null }
    return User { id }                        // becomes a User? by itself
}

function parseDigit(c: char): i32! {
    if c < '0' || c > '9' { return error("not a digit: {c}") }
    return (c as u8 - '0' as u8) as i32
}

function total(text: &str): i32! {
    let n = parseDigit('7')?                  // an error goes up to the caller
    let m = parseDigit('x').or(0)             // or a value in its place
    let k = parseDigit('y') or err {          // or is handled here
        println("skipped: {err.message}")
        0
    }
    return n + m + k
}

if let user = findUser(3) { println("{user.id}") }   // only if there is a value
let name = findUser(3)?.name                         // in a function giving `T?`: null goes up
```

Errors are values the function returns, not exceptions: nothing is slower when there is no
error. `T!` fails with an `Error` ([builtins.md](builtins.md#errors)); `T!MyError` with a
type of your own: `return error(MyError.Empty)`.

| Form | What it does |
|---|---|
| `f()?` | the value, or return the error (or null) to the caller |
| `return error("text")` | fail with an `Error` with this message |
| `f() or err { ... }` | handle the error here (`or { ... }` without a name); the block gives a value or leaves |
| `f().or(value)` | the value, or `value` if it failed (worked out only then) |
| `f().context("reading settings")` | the same error, its message after "reading settings: " |
| `match f() { .Ok(v) => ..., .Error(e) => ... }` | each case its own arm |
| `match x { null => ..., v => ... }` | a `T?`: `null`, and patterns for the value inside (`0`, `.Circle(r)`, `v if v > 9`) |

A function that may fail **and** may find nothing gives `T?!`: `return value`, `return null`
and `return error(...)` all fit it, and `?` passes the error up and keeps the `T?`.

```
function nameOf(id: i32): string?! {
    if id < 0 { return error("no negative ids") }
    if id == 0 { return null }                // nothing found: not an error
    return string.from("user {id}")
}

if let name = nameOf(7)? { println(name) } else { println("no one") }
```

Several calls that may fail, handled in one place: put them in a function that can fail,
then handle its error once. When a program's `main` fails, the error is printed with the
places it went through.

```
function load(url: &str): string! {
    let res = http.get(url).context("loading {url}")?
    return res.text()?
}

let page = load(url) or err {
    println("cannot load: {err.message}")
    return
}

match parseDigit(c) {
    .Ok(d) if d > 5 => println("big"),
    .Ok(d) => println("small"),
    .Error(e) => println("bad: {e.message}"),
}
```

## Interfaces

```
interface Shape {
    function area(self): f64
}

struct Square { side: f64 }

implement Shape for Square {
    function area(self): f64 { return self.side * self.side }
}

implement Shape for f64 {                    // built-in types too
    function area(self): f64 { return *self }
}
```

## Generics

```
function max[T: Ord](a: T, b: T): T {
    if a > b { return a }
    return b
}

struct Pair[A, B] {
    first: A
    second: B
}

enum Tree[T] {
    Leaf(T)
    Empty
}

let m = max(3, 9)
let b = max[u8](200, 100)                    // the type written out
function describe[S: Shape](s: &S) { ... }   // any type with the Shape interface
function sum[T: Num + Copy](items: &[]T) { ... }
```

## Closures

```
let add = (a: i32, b: i32) => a + b
let twice = (x: i32) => { return x * 2 }
let full = function(a: i32, b: i32): i32 { return a * b }

function apply(f: function(i32): i32, x: i32): i32 { return f(x) }
apply((x) => x + 1, 41)

function adder(n: i32): function(i32): i32 {
    return move (x) => x + n                 // `move`: the closure keeps `n`
}
```

A function returning `T` can be given where one returning `T!` or `T?` is expected: its
result is wrapped. An arrow closure for a `!` function may end without `return`.

```
function twice(x: i32): i32 { return x * 2 }
function run(f: function(i32): i32!) { ... }
run(twice)                                   // twice's result becomes Ok

function each(f: function(i32): !) { ... }
each((i) => {
    if i > 3 { return error("too far: {i}") }
    println(i)
})
```

## Arrays and slices

```
var a = [10, 20, 30, 40, 50]         // [5]i32
let zeros: [8]u8 = [0; 8]            // eight zeros
a[0] = 7
let n = a.len()
let part = &a[1..3]                  // a slice (&[]i32): 20, 30
let first = &a[..=1]
let rest = &a[3..]
var grid: [3][3]u8 = [[0; 3]; 3]
```

Indexes are checked: going past the end stops the program with a message. Text (`&str`)
is UTF-8, and its ranges count bytes: a range must start and end between characters
(`&"বাংলা"[0..3]` is `ব`, `[0..2]` stops the program). To search byte by byte use
`text.find`, `text.contains` or `text.isAt` (`import core.text`).

## Lists and maps

`List` and `Map` need no import.

```
var names: List[&str] = ["Ada", "Rahim"]   // a list (it grows on the heap)
names.push("Mina")
names[0] = "Ana"
let firstTwo = &names[0..2]                // a slice of it
for n in names { println(n) }

var ages: Map[&str, i32] = ["Ada": 36, "Rahim": 41]
ages["Mina"] = 30                          // set
let a = ages["Ada"].or(0)                  // `m[key]` is `V?`: null if it is not there
if let r = ages["Rahim"] { println("{r}") }
let empty: Map[&str, i32] = [:]

names.sort()                               // also sortBy, contains, indexOf, reverse
struct Point { x: i32, y: i32 }
var seen: Map[Point, bool] = [:]           // structs as keys; `p == q` compares them
```

The type of a list or map literal comes from where it goes: `let l: List[i64] = [1, 2]`
(without it, `[1, 2]` is an array). `m[key]` gives a copy, so it needs values that are Copy;
a map of other values is read with its methods.

## References and pointers

```
function increment(n: &mut i32) { *n += 1 }

var n = 41
increment(&mut n)

unsafe {
    let p = &mut n as *mut i32               // a raw pointer
    *p = 100
    let q = a.ptr()                          // the first item's address
    let third = *q.add(2)
}
```

See [memory.md](memory.md).

## Other names

```
type Table = Map[string, u32]            // another name for a type
@alias("যোগ")
function add(a: i32, b: i32): i32 { ... } // callable as add or যোগ
```

## Async

```
import std.task
import std.time { Duration }

async function slowDouble(n: i32): i32 {
    await task.sleep(Duration.millis(100))    // other tasks run meanwhile
    return n * 2
}

function main() {
    let n = task.block(slowDouble(21))        // runs the tasks until this one is done
    println("{n}")
}
```

Calling an `async function` runs nothing yet: it gives a `Future[T]`, and `await` (inside
another async function) or `task.block` runs it.

## Printing values

`print` and `println` take any value; `"{x}"` puts any value in text:

```
println(42)
println(p)                  // Point { x: 1, y: 2 }
println(Shape.Circle(2.0))  // Circle(radius: 2.0)
println([1, 2, 3])          // [1, 2, 3]
println(list)               // [7, 8]
println(maybe)              // null, or the value
println(err)                // its message
println("at {p}")           // at Point { x: 1, y: 2 }
```

A type with `implement Display for T` is shown by it; any other type by what the compiler
makes for it: the name and fields of a struct, the variant of an enum and its data, the items
of an array. It is made while compiling, only for types that are printed. A field marked
`@hidden` is shown as `***`:

```
struct Login {
    user: &str
    @hidden
    password: &str
}
println(login)              // Login { user: mina, password: *** }
```

## Attributes

An attribute starts with `@` and goes before a declaration. Each has a Bangla name too
(`@পরীক্ষা` is `@test`); what is in the parentheses stays as it is (`@ওএস("windows")`):

| Attribute | Bangla | |
|---|---|---|
| `@test` | `@পরীক্ষা` | a test, run by `bnl test` |
| `@alias("name")` | `@অপরনাম` | a second name for a function, struct, enum, variant, field, method or constant |
| `@hidden` | `@গোপন` | a field shown as `***` when its struct is printed |
| `@notSend` | `@অপাঠ্য` | a type that must stay on one thread |
| `@os("windows")`, `@os("linux")`, `@os("macos")`, `@os("none")`, `@os("wasi")` | `@ওএস` | only compiled for that system; `@os("!macos")`: for every other one (several: all must hold) |
| `@arch("x86_64")`, `@arch("x86")`, `@arch("arm64")`, `@arch("arm")`, `@arch("riscv32")`, `@arch("avr")`, `@arch("wasm32")` | `@আর্কিটেকচার` | only for that processor; `@arch("!arm64")`: for every other one |
| `@chip("rp2040")` | `@চিপ` | only for that microcontroller chip (`--target rp2040`, `stm32f411`, ...: a chip file from a package); `@chip("!rp2040")`: for every other target |
| `@link("name")` | `@লিংক` | the library a C function comes from (a system DLL on Windows, else next to the program); on macOS also a full path: `@link("/usr/lib/libsqlite3.dylib")` |
| `@symbol("name")` | `@প্রতীক` | a C function's name for the linker, if it differs |
| `@variadic("n")` | `@বহুচলক` | a C function with `n` fixed parameters and a variable number after them |
| `@export` / `@export("name")` | `@রপ্তানি` | a function C (and other languages) can call |
| `@repr("C")` | `@বিন্যাস` | a struct laid out as C lays it out |
| `@system` | `@সিস্টেম` | called by the operating system (a thread's start) |
| `@interrupt("SysTick")` | `@বাধা` | a microcontroller's interrupt handler |

The library also uses `@needs` (`@প্রয়োজন`), `@needsCopy` (`@কপি_প্রয়োজন`), `@ownsArguments`
(`@যুক্তির_মালিকানা`) and `@intrinsic` (`@অন্তর্নিহিত`).
