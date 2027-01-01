# bnl build

`bnl build` compiles a program to an executable file.

## Form

```
bnl build [file] [options]
```

## Example

```
bnl build
bnl build --release -o fast.exe
bnl build --target x86_64-linux
```

In the folder of `hello`, the first makes `hello.exe` (on Linux and macOS: `hello`).

## Notes

- `--release` optimizes; the runtime checks (overflow, bounds) stay.
- `--target` builds for another system or a microcontroller; `--emit dll` or `lib` makes a library for C.
- `-o` names the output file; `--debug` adds debug info.

## See also

- [`bnl run`](run.md)
- [`bnl check`](check.md)
- [The bnl command](../tools.md)
