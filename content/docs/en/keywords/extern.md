# extern

`extern` (Bangla: `বাহ্যিক`) declares a function written in C, or makes one that C can call.

## Form

```
@link("library")
extern "C" function name(x: Type): Type
```

## Example

```
@link("geo")                                  // geo.dll / libgeo.so / libgeo.dylib
extern "C" function geo_area(w: f64, h: f64): f64

function main() {
    let a = unsafe { geo_area(2.0, 3.0) }
    println(a)
}
```

## Notes

- `@link` names the C library. Calling the function needs `unsafe { }`.
- `bnl bind` writes these declarations from a C header.
- This example needs the C library `geo` to run.

## See also

- [`unsafe`](unsafe.md)
- [C libraries](../guides/ffi.md)
- [Keywords](../keywords.md)
