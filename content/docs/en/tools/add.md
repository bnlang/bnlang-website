# bnl add

`bnl add` adds a package to the program's `bnl.toml`.

## Form

```
bnl add <url>[@version]
bnl add <folder>
```

## Example

```
bnl add https://github.com/bnlang/postgres
bnl add https://github.com/bnlang/postgres@0.2.0
bnl add ../packages/rp
```

`bnl.toml` then has it under `[dependencies]`:

```toml
[dependencies]
rp = { path = "../packages/rp" }
```

## Notes

- With no version it takes the newest.
- The package's name comes from its own `bnl.toml`; `bnl add name --git URL` uses another name.
- `bnl.lock` records the exact versions.

## See also

- [`bnl update`](update.md)
- [`bnl fetch`](fetch.md)
- [Packages](../guides/packages.md)
- [The bnl command](../tools.md)
