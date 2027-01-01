# bnl test

`bnl test` runs the program's `@test` functions, each in its own process.

## Form

```
bnl test [name]
```

## Example

```
bnl test
```

```
running 1 test
test main.addsNumbers ... ok

1 passed, 0 failed
```

## Notes

- `bnl test name` runs only the tests whose name has `name`.
- The exit code is 1 when a test fails, for CI.

## See also

- [`@test`](../attributes/test.md)
- [The bnl command](../tools.md)
