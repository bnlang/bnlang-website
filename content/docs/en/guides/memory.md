# Memory

Bnlang has no garbage collector. Every value has one **owner**; when the owner goes away, the
value is cleaned up and its memory given back, at a point the compiler knows. The compiler
checks the rules below, so a program cannot use memory after it is freed, free it twice, or
change a value while something else reads it.

## Owners

A variable owns its value. At the end of its block the value is cleaned up:

```
function main() {
    let name = string.from("Mina")      // memory taken here
    var list: List[i32] = List.new()
    list.push(5)
}                                       // list and name are cleaned up here
```

Cleaning up happens at the same point on every run. There is no background work and no
pause.

## Moving

Giving a value to another variable, or to a function, **moves** it: the new owner has it,
and the old variable cannot be used any more.

```
let a = string.from("hi")
let b = a              // b owns the text now
println(a.text())      // error: `a` was moved

function keep(s: string) { ... }
keep(b)                // keep owns it; b cannot be used after this
```

So each value is cleaned up exactly once, by its last owner.

## Copying

Values of a **Copy** type are copied instead of moved; the old variable stays usable.
Numbers, `bool`, `char`, references, and structs and enums made only of Copy fields are
Copy:

```
let x = 5
let y = x              // a copy: x is still 5

struct Point { x: i32, y: i32 }     // all fields Copy: Point is Copy
let p = Point { x: 1, y: 2 }
let q = p              // a copy
```

`string`, `List` and `Map` own memory on the heap, so they are moved. `s.copy()` makes a
second `string`; for a `List`, `pushAll(other.items())` fills a new one.

## Borrowing

A **reference** uses a value without owning it:

```
function show(s: &str) { println(s) }               // &: read
function add(list: &mut List[i32]) { list.push(1) } // &mut: read and change

var items: List[i32] = List.new()
add(&mut items)
println("{items.len()}")
```

The rules:

1. A reference cannot outlive the value it points to.
2. A value can have **many readers** (`&`) **or one writer** (`&mut`), not both at the same
   time.
3. While a value is borrowed, it cannot be moved away.

```
var list: List[i32] = List.new()
let first = &list
list.push(1)           // error: list is borrowed (by first) while it is changed
println("{first.len()}")
```

Rule 2 also keeps two threads from changing the same value at once.

## Methods and self

A method says how it uses its value:

| | | |
|---|---|---|
| `function len(self)` | reads it | `p.len()` borrows `p` |
| `function grow(mut self)` | changes it | `p` must be a `var` |
| `function finish(move self)` | takes it | `p` is moved into the method |

## Cleanup of your own: drop

A struct or enum can have a `drop` method. It runs when the value goes away: at the end of
the owner's block, when the variable gets a new value, or when the program leaves the block
early (`return`, `break`, `?`):

```
struct Connection {
    id: u32

    function drop(mut self) {
        println("closing {self.id}")       // runs once, by itself
    }
}

function main() {
    let c = Connection { id: 1 }
    println("working")
}                                          // "closing 1"
```

`drop` cannot be called directly, and runs exactly once, also for moved values: a value that
was moved away is cleaned up by its new owner. Files, sockets and threads in the library close
themselves this way.

## Freeing early

`List`, `string` and `Map` have `free()`: it gives the memory back at once and leaves an empty
value. It is never needed; it is for big values that are done long before their block ends.

```
var data = fs.readBytes("big.bin")?
process(&data)
data.free()            // 1 GB given back now, not at the end of main
```

## Values on the heap

| Type | Owners | |
|---|---|---|
| `Box[T]` | one | a value on the heap: for values that contain values of their own type (a tree, a linked list), and big values moved often |
| `shared[T]` | several | `a.share()` makes another owner; the value is cleaned up when the last owner goes away; read only; one thread |
| `List[T]`, `Map[K, V]`, `string` | one | grow as needed |

```
import alloc.box { Box }
import alloc.shared { shared }

struct Node {
    value: i32
    next: Box[Node]?
}

let list = Node { value: 1, next: Box.new(Node { value: 2, next: null }) }

let config = shared.new(string.from("settings"))
let other = config.share()
println("{config.owners()}")        // 2
```

Two `shared` values that point to each other never reach zero owners, so they are never
cleaned up. Give such structures one owner (a `List` of nodes, with indexes between them).

## Threads

A value can go to another thread only if its type is **Send**. Most types are; references
are not (the thread could outlive what they point to), and neither is `shared` (its count of
owners is for one thread). The compiler checks this when a thread is started.

## Checks while running

Some mistakes can only be seen while the program runs. They stop it with a message saying
what and where, instead of reading or writing the wrong memory:

```
panic: index out of bounds at main.bnl:12:15
panic: integer overflow at main.bnl:20:9
panic: division by zero at main.bnl:31:11
```

## unsafe

Inside `unsafe { }` the compiler allows what it cannot check: raw pointers (`*const T`,
`*mut T`), reading and writing `static` variables, and calling C functions. The program
must make sure these are right.

```
var n = 41
unsafe {
    let p = &mut n as *mut i32
    *p += 1
}
```

The library uses `unsafe` inside `List`, `Map`, `Box` and the system calls, behind safe
functions; most programs never need it.

## Summary

| Mistake | Prevented by |
|---|---|
| using memory after it is freed | ownership and borrowing (compile time) |
| freeing twice | ownership: one owner, one cleanup (compile time) |
| forgetting to free | cleanup at the end of the owner's block (automatic) |
| a reference to a value that is gone | borrowing rule 1 (compile time) |
| two writers at once, data races | borrowing rule 2 and Send (compile time) |
| reading past the end | index checks (run time) |
| null values | `T?` must be checked before use (compile time) |
