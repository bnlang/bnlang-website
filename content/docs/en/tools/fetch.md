# bnl fetch

`bnl fetch` downloads the program's packages, so it can be built without a network later.

## Form

```
bnl fetch
```

## Example

```
bnl fetch
```

```
bnl: 1 package ready
```

## Notes

- Then `bnl build --offline` uses only what was downloaded.
- `--locked` stops when `bnl.lock` would change, for automated builds.

## See also

- [`bnl add`](add.md)
- [`bnl update`](update.md)
- [The bnl command](../tools.md)
