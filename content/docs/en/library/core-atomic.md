# core.atomic

Atomic operations on integers in memory, for code that shares memory between threads.

## Example

```
import core.atomic { atomicAdd, atomicLoad }

function main() {
    var n: i64 = 5
    unsafe {
        let before = atomicAdd(&mut n as *mut i64, 3)
        println("{before} -> {atomicLoad(&n as *const i64)}")
    }
}
```

```
5 -> 8
```

## Notes

- They take raw pointers, so they are called in `unsafe { }`.
- Most programs use `std.sync` (`Mutex`, `Atomic`, channels) instead.

## See also

- [`std.thread`](std-thread.md)
- [All modules](../library.md)
