# @symbol

`@symbol` (Bangla: `@প্রতীক`) gives a C function's name for the linker, when it differs from its name in Bnlang.

## Form

```
@symbol("name")
extern "C" function name(...): Type
```

## Example

```
// std/libc.bnl
@os("macos")
@arch("x86_64")
@symbol("stat$INODE64")
public extern "C" function stat(path: *const u8, buffer: *mut u8): i32
```

## Notes

- It can only be used in the library; a program gets an error for it.
- Some systems name a function differently for the linker: on Intel macOS `stat` is `stat$INODE64`.

## See also

- [`@link`](link.md)
- [All attributes](../attributes.md)
