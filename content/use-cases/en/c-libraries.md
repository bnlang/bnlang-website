# Libraries for other software

Build a library that other programs call, or use a library written in C.

## What you get

- `extern` declares a function of a C library, and `@link` names the library.
- `bnl bind` writes those declarations from a C header.
- `--emit dll` and `--emit lib` build a shared or static library, with a generated C header
  (`mylib.h`), for any program that can call C.

## Try it

```bnl
@repr("C")                                    // laid out as C lays out the struct
struct Point { x: f64, y: f64 }

@link("geo")                                  // geo.dll / libgeo.so / libgeo.dylib
extern "C" function geo_area(a: Point, b: Point): f64

function main() {
    let a = unsafe { geo_area(Point { x: 0.0, y: 0.0 }, Point { x: 2.0, y: 3.0 }) }
    println("{a}")
}
```

```bash
bnl bind geo.h --link geo
```

## Read more

- [C libraries](/docs/guides/ffi/)
