# bnl bind {#bnl-bind}

`bnl bind` একটি C হেডারের জন্য Bnlang ঘোষণা লেখে।

## রূপ {#form}

```
bnl bind header.h [-o file.bnl] [--link library]
```

## উদাহরণ {#example}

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

## লক্ষ করুন {#notes}

- `-I folder` ও `-D NAME=value` C কম্পাইলারের মতোই; `--target` সিস্টেম বেছে নেয় (C-এর আকার আলাদা হয়)।
- এটি যে ফাইল লেখে তা import করুন, আর `unsafe { }`-এর ভেতরে ফাংশনগুলো ডাকুন।

## আরও দেখুন {#see-also}

- [C লাইব্রেরি](../guides/ffi.md)
- [bnl কমান্ড](../tools.md)
