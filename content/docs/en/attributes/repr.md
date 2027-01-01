# @repr

`@repr` (Bangla: `@বিন্যাস`) lays a struct out in memory as C does, so it can be passed to C.

## Form

```
@repr("C")
struct Name { ... }
```

## Example

```
import core.mem

@repr("C")
struct Pixel {
    r: u8
    value: u32
    g: u8
}

function main() {
    println(mem.sizeOf[Pixel]())
}
```

```
12
```

## Notes

- The fields stay in the order written, with C's padding between them.
- Without it the compiler may order fields to take less room.

## See also

- [`@export`](export.md)
- [C libraries](../guides/ffi.md)
- [All attributes](../attributes.md)
