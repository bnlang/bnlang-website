# @notSend

`@notSend` (Bangla: `@অপাঠ্য`) marks a type that must stay on one thread.

## Form

```
@notSend
struct Name { ... }
```

## Example

```
// alloc/shared.bnl
@notSend // its count of owners is not atomic: one thread only
public struct shared[T] {
    count: *mut usize
    value: *mut T
}
```

## Notes

- It can only be used in the library; a program gets an error for it.
- A value of such a type, or one holding it, cannot go to another thread: the compiler says so.
- The others are `Send` by themselves.

## See also

- [Threads](../language/threads.md)
- [All attributes](../attributes.md)
