# @variadic

`@variadic` (Bangla: `@বহুচলক`) marks a C function that takes `n` fixed parameters and a variable number after them.

## Form

```
@variadic("n")
extern "C" function name(...): Type
```

## Example

```
// std/libc.bnl
@os("macos")
@variadic("2")
public extern "C" function open(path: *const u8, flags: i32, mode: u32): i32
```

## Notes

- It can only be used in the library; a program gets an error for it.
- Such a function is called differently on some processors, so the compiler must know where the variable part starts.

## See also

- [`@link`](link.md)
- [All attributes](../attributes.md)
