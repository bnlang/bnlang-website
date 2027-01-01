# অন্য সফটওয়্যারের জন্য লাইব্রেরি {#libraries-for-other-software}

এমন লাইব্রেরি তৈরি করুন যা অন্য প্রোগ্রাম কল করে, অথবা C-তে লেখা লাইব্রেরি ব্যবহার করুন।

## যা পাবেন {#what-you-get}

- `extern` একটি C লাইব্রেরির ফাংশন (function) ঘোষণা করে, আর `@link` লাইব্রেরির নাম দেয়।
- `bnl bind` একটি C হেডার থেকে সেই ঘোষণাগুলো লিখে দেয়।
- `--emit dll` ও `--emit lib` shared বা static লাইব্রেরি বানায়, স্বয়ংক্রিয় C হেডারসহ (`mylib.h`), C
  কল করতে পারে এমন যেকোনো প্রোগ্রামের জন্য।

## চালিয়ে দেখুন {#try-it}

```bnl
@বিন্যাস("C")                                    // C যেভাবে গঠন সাজায়, সেভাবে
গঠন Point { x: f64, y: f64 }

@লিংক("geo")                                  // geo.dll / libgeo.so / libgeo.dylib
বাহ্যিক "C" ফাংশন geo_area(a: Point, b: Point): f64

ফাংশন main() {
    ধরি a = অনিরাপদ { geo_area(Point { x: 0.0, y: 0.0 }, Point { x: 2.0, y: 3.0 }) }
    লাইনলিখুন("{a}")
}
```

```bash
bnl bind geo.h --link geo
```

## আরও পড়ুন {#read-more}

- [C লাইব্রেরি](/docs/guides/ffi/)
