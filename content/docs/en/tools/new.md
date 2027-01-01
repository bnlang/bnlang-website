# bnl new

`bnl new` makes a new program: a folder with `bnl.toml` and a `main.bnl` to start from.

## Form

```
bnl new <name>
```

## Example

```
bnl new hello
```

```
made hello: bnl.toml, main.bnl, .gitignore

    cd hello
    bnl run
    bnl test
```

The `main.bnl` it writes:

```text
// hello: `bnl run` runs it, `bnl test` runs its tests, `bnl build` makes hello.exe.

function main() {
    println("Hello from hello!")
    println("2 + 3 = {add(2, 3)}")
}

function add(a: i32, b: i32): i32 {
    return a + b
}

@test
function addsNumbers() {
    assert(add(2, 3) == 5)
    assert(add(-1, 1) == 0)
}
```

## Notes

- `bnl.toml` holds the program's name, version and packages.
- A `.gitignore` leaves the built files out of git.

## See also

- [`bnl run`](run.md)
- [`bnl test`](test.md)
- [The bnl command](../tools.md)
