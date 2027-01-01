# @export

`@export` (Bangla: `@রপ্তানি`) makes a function that C, and any language that calls C, can call.

## Form

```
@export("name")
function name(...): Type
```

## Example

```
@export("shape_area")
function area(width: f64, height: f64): f64 {
    return width * height
}
```

Build it as a library:

```
bnl build --emit dll geo.bnl
```

## Notes

- The build makes `geo.dll` (Linux `libgeo.so`, macOS `libgeo.dylib`) and `geo.h`, which declares `shape_area` for C.
- `@export` with no name keeps the function's own name.
- On a microcontroller it also provides the library's hooks, such as `bnl_console_write`.

## See also

- [C libraries](../guides/ffi.md)
- [`@repr`](repr.md)
- [All attributes](../attributes.md)
