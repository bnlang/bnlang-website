# @test

`@test` (Bangla: `@পরীক্ষা`) marks a function as a test, run by `bnl test`.

## Form

```
@test
function name() { ... }
```

## Example

```
function add(a: int, b: int): int {
    return a + b
}

function main() {
    println(add(2, 3))
}

@test
function addsNumbers() {
    assert(add(2, 3) == 5)
}
```

`bnl test`:

```
running 1 test
test main.addsNumbers ... ok

1 passed, 0 failed
```

## Notes

- Each test runs in its own process, so one that stops does not stop the others.
- A test passes when it returns without a panic or an error; it may return `!`.
- `bnl test name` runs only the tests whose name has `name`.

## See also

- [`assert`](../globals/assert.md)
- [All attributes](../attributes.md)
