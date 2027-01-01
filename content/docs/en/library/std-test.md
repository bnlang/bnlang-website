# std.test

Part of what `bnl test` builds: it tells the program which `@test` function to run.

## Example

```
import std.test

function main() {
    let started = test.testIndex() != 4294967295
    println(started)
}
```

Run with `bnl run`, not `bnl test`:

```
false
```

## Notes

- Programs rarely use it: write `@test` functions and run `bnl test`.

## See also

- [`@test`](../attributes/test.md)
- [`bnl test`](../tools/test.md)
- [All modules](../library.md)
