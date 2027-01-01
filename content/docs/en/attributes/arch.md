# @arch

`@arch` (Bangla: `@আর্কিটেকচার`) compiles a declaration only for one kind of processor.

## Form

```
@arch("x86_64")
```

## Example

```
@arch("x86_64")
function processor(): &str {
    return "x86-64"
}

@arch("!x86_64")
function processor(): &str {
    return "another processor"
}

function main() {
    println(processor())
}
```

On an x86-64 computer:

```
x86-64
```

## Notes

- The processors: `x86_64`, `x86`, `arm64`, `arm`, `riscv32`, `avr`, `wasm32`.
- `!` means every other one: `@arch("!arm64")`.

## See also

- [`@os`](os.md)
- [All attributes](../attributes.md)
