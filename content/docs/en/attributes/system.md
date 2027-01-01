# @system

`@system` (Bangla: `@সিস্টেম`) marks a function the operating system calls, such as the start of a thread.

## Form

```
@system
function name(...): Type
```

## Example

```
// std/thread.bnl
@system
function threadMain(start: *mut u8): u32 {
    ...
}
```

## Notes

- It can only be used in the library; a program gets an error for it.
- On 32-bit Windows the system calls functions differently from Bnlang; this uses the system's way.

## See also

- [Threads](../language/threads.md)
- [All attributes](../attributes.md)
