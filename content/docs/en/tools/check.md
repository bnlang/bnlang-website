# bnl check

`bnl check` looks for errors without making a program: faster than a build.

## Form

```
bnl check [file]
```

## Example

```
function main() {
    let n: i32 = "five"
}
```

```
bnl check bad.bnl
```

```
error: mismatched types: expected `i32`, found `&str`
 --> bad.bnl:2:18
  |
2 |     let n: i32 = "five"
  |                  ^^^^^^ this is `&str`

bnl: 1 error
```

## Notes

- `--message-format=json` prints one line of JSON per message, for editors.
- `--stdin-file F` reads the text of file `F` from standard input (an editor's unsaved text).

## See also

- [`bnl build`](build.md)
- [The bnl command](../tools.md)
