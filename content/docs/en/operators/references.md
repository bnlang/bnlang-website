# References: & and *

Lending a value without giving it away, and reading through a reference.

## The operators

| | |
|---|---|
| `&x` | lend `x` to read |
| `&mut x` | lend `x` to change |
| `*r` | the value a reference points to |

## Example

```
function double(n: &mut int) {
    *n *= 2
}

function length(text: &str): usize {
    return text.len()
}

function main() {
    var count = 21
    double(&mut count)
    println(count)
    let name = string.from("Mina")
    println(length(&name))
}
```

```
42
4
```

## Notes

- Many `&x` can be lent at once, or one `&mut x`, not both: the compiler checks it.
- A `&string` is taken where a `&str` is wanted.

## See also

- [`mut`](../keywords/mut.md)
- [Memory](../guides/memory.md)
- [All operators](../operators.md)
