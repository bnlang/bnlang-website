# @link

`@link` (Bangla: `@লিংক`) names the C library an `extern` function comes from.

## Form

```
@link("name")
extern "C" function name(...): Type
```

## Example

```
@os("windows")
@link("kernel32")
extern "C" function GetCurrentProcessId(): u32

function main() {
    let id = unsafe { GetCurrentProcessId() }
    println(id > 0)
}
```

On Windows:

```
true
```

## Notes

- On Windows a system DLL (`kernel32`), else a library next to the program.
- On macOS it can be a full path: `@link("/usr/lib/libsqlite3.dylib")`.
- Pick the library per system with `@os`.

## See also

- [`extern`](../keywords/extern.md)
- [C libraries](../guides/ffi.md)
- [All attributes](../attributes.md)
