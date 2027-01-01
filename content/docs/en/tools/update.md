# bnl update

`bnl update` moves the packages to the newest versions `bnl.toml` allows.

## Form

```
bnl update [name]
```

## Example

```
bnl update
```

```
bnl: already the newest versions
```

## Notes

- It rewrites `bnl.lock`.
- `bnl update name` updates only that package.

## See also

- [`bnl add`](add.md)
- [`bnl fetch`](fetch.md)
- [The bnl command](../tools.md)
