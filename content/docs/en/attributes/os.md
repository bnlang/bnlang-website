# @os

`@os` (Bangla: `@ওএস`) compiles a declaration only for one operating system.

## Form

```
@os("windows")
```

## Example

```
@os("windows")
function systemName(): &str {
    return "Windows"
}

@os("!windows")
function systemName(): &str {
    return "not Windows"
}

function main() {
    println(systemName())
}
```

On Windows:

```
Windows
```

## Notes

- The systems: `windows`, `linux`, `macos`, `wasi`, and `none` (microcontrollers).
- `!` means every other system: `@os("!windows")`.
- With several attributes, all must hold: `@os("macos")` and `@arch("arm64")`.

## See also

- [`@arch`](arch.md)
- [`@chip`](chip.md)
- [All attributes](../attributes.md)
