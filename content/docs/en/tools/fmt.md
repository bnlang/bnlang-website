# bnl fmt

`bnl fmt` lays code out the standard way: indentation, spaces and blank lines.

## Form

```
bnl fmt [files or folders]
```

## Example

```
function main(){
let x=1+2
  println( x )
}
```

```
bnl fmt messy.bnl
```

```
function main() {
    let x = 1 + 2
    println(x)
}
```

## Notes

- It prints one file; `--write` changes the files.
- `--check` lists the files not formatted, with exit code 1 (for CI).
- Each line stays a line and comments stay; a file with syntax errors is left alone.

## See also

- [`bnl translate`](translate.md)
- [The bnl command](../tools.md)
