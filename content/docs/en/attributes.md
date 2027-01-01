# Attributes

An attribute starts with `@` and goes before a declaration. Each has a Bangla name too; what is in the parentheses stays as it is: `@ওএস("windows")`.

| | Bangla | |
|---|---|---|
| [`@test`](attributes/test.md) | `@পরীক্ষা` | marks a function as a test, run by `bnl test` |
| [`@alias("name")`](attributes/alias.md) | `@অপরনাম` | gives a second name to a function, struct, enum, variant, field, method or constant |
| [`@hidden`](attributes/hidden.md) | `@গোপন` | hides a field when its struct is printed: it shows as `***` |
| [`@notSend`](attributes/notsend.md) | `@অপাঠ্য` | marks a type that must stay on one thread |
| [`@os("windows")`](attributes/os.md) | `@ওএস` | compiles a declaration only for one operating system |
| [`@arch("x86_64")`](attributes/arch.md) | `@আর্কিটেকচার` | compiles a declaration only for one kind of processor |
| [`@chip("rp2040")`](attributes/chip.md) | `@চিপ` | compiles a declaration only for one microcontroller chip |
| [`@link("name")`](attributes/link.md) | `@লিংক` | names the C library an `extern` function comes from |
| [`@symbol("name")`](attributes/symbol.md) | `@প্রতীক` | gives a C function's name for the linker, when it differs from its name in Bnlang |
| [`@variadic("n")`](attributes/variadic.md) | `@বহুচলক` | marks a C function that takes `n` fixed parameters and a variable number after them |
| [`@export("name")`](attributes/export.md) | `@রপ্তানি` | makes a function that C, and any language that calls C, can call |
| [`@repr("C")`](attributes/repr.md) | `@বিন্যাস` | lays a struct out in memory as C does, so it can be passed to C |
| [`@system`](attributes/system.md) | `@সিস্টেম` | marks a function the operating system calls, such as the start of a thread |
| [`@interrupt("Name")`](attributes/interrupt.md) | `@বাধা` | makes a function a microcontroller's interrupt handler: the hardware calls it |

`@notSend`, `@symbol`, `@variadic` and `@system` can only be used in the library.
