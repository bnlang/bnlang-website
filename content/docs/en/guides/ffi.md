# C and other languages

Bnlang calls C, and C (or any language that can call C) calls Bnlang. Both follow C's rules
for each system, so libraries written for C work as they are.

## Calling C

```
@repr("C")                                    // laid out as C lays out the struct
struct Point { x: f64, y: f64 }

@link("geo")                                  // geo.dll / libgeo.so / libgeo.dylib
extern "C" function geo_area(a: Point, b: Point): f64

function main() {
    let a = unsafe { geo_area(Point { x: 0.0, y: 0.0 }, Point { x: 2.0, y: 3.0 }) }
    println("{a}")
}
```

- What crosses: integers, floats, `bool`, raw pointers (`*const T`, `*mut T`),
  `extern "C" function(...)` addresses, and `@repr("C")` structs (by value too).
- Text and lists go as an address and a length (`list.items().ptr()`, `list.len()`). C text
  must end in a zero byte: add it.
- Calling C is `unsafe`: Bnlang cannot check what C does with memory.
- `--link file` links one more file (a `.lib`, `.a`, `.o`; macOS: a `.tbd`).

### C calling back

```
extern "C" function onEach(p: *const Point, i: i32): bool { ... }   // C may call it
let f: extern "C" function(*const Point, i32): bool = onEach        // its address, for C
```

## bnl bind: a binding from a header

```
bnl bind sqlite3.h --link sqlite3                     # sqlite3.bnl
bnl bind -I include include/lib.h --link lib -o lib.bnl
```

- Functions become `extern "C"` declarations, structs `@repr("C")` structs, enums and
  `#define` numbers and texts constants; typedefs become their types.
- What Bnlang cannot say is left out, with the reason at the end of the file: variadic
  functions (`printf`), bit fields, `long double`, packed structs by value.
- A binding is for one target (`--target`): C's `long` is 32 bits on Windows and 64 on
  Linux and macOS.

## Wrapping a C library as a package

The binding is raw: pointers, `unsafe`, C's error codes. A good package keeps it private
and offers a safe API on top:

```
// lite.bnl, in a package "sqlite"
import app.c                               // the extern "C" declarations, not public

public struct Database {
    handle: *mut u8

    public function open(path: &str): Database! {
        var name: List[u8] = List.new()
        name.pushAll(path.bytes())
        name.push(0)                       // C text ends in a zero byte
        var handle = 0 as *mut u8
        let code = unsafe { c.sqlite3_open_v2(name.items().ptr(), &mut handle as *mut *mut u8, 6, 0 as *const u8) }
        if code != 0 { return error("sqlite: cannot open {path} ({code})") }
        return Database { handle: handle }
    }

    function drop(mut self) {              // closed when it goes away
        unsafe { let _ = c.sqlite3_close_v2(self.handle) }
    }
}
```

- Turn error codes into `T!` with a message.
- Close and free in `drop`, so users never leak.
- Copy C's text into `string` before giving it out; never give out C's pointers.
- Pick the library per system with `@os`: the `sqlite` package links `winsqlite3` on Windows,
  `libsqlite3.so.0` on Linux and `/usr/lib/libsqlite3.dylib` on macOS.

## Bnlang for other languages

```
@export("shape_area")                         // a C function named shape_area
function area(a: Point, b: Point): f64 { ... }
```

```
bnl build --emit dll mylib.bnl    # mylib.dll (+ mylib.dll.lib) / libmylib.so / libmylib.dylib, and mylib.h
bnl build --emit lib mylib.bnl    # static: mylib.lib / libmylib.a, and mylib.h
```

- Only `@export` functions are visible outside; `mylib.h` declares them for C.
- A library needs no `main` and no C runtime.
- Any language that loads C libraries can use it.
