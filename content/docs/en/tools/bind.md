# bnl bind

`bnl bind` writes Bnlang declarations for a C header.

## Form

```
bnl bind header.h [-o file.bnl] [--link library]
```

## Example

```text
#include <stdint.h>

typedef struct { double x; double y; } Point;

double geo_area(Point a, Point b);
int32_t geo_count(const char *name);
```

```
bnl bind geo.h --link geo
```

```
bnl: geo.bnl: 2 functions, 1 structs, 0 constants
```

`geo.bnl`:

```text
// Made by `bnl bind geo.h` for x86_64-windows: the C declarations of the header
// as Bnlang. C's `long` is 32 bits there; calling C is `unsafe`.

@repr("C")
public struct Point {
    public x: f64
    public y: f64
}

@link("geo")
public extern "C" function geo_area(a: Point, b: Point): f64
@link("geo")
public extern "C" function geo_count(name: *const u8): i32
```

## Notes

- `-I folder` and `-D NAME=value` are as for a C compiler; `--target` picks the system (C's sizes differ).
- Import the file it writes, and call the functions inside `unsafe { }`.

## See also

- [C libraries](../guides/ffi.md)
- [The bnl command](../tools.md)
