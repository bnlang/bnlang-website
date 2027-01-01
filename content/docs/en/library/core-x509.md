# core.x509

X.509 certificates: reading them and checking them against trusted roots.

## Example

```
import std.certs

function main() {
    let roots = certs.builtIn()
    println(roots.len() > 100)
}
```

```
true
```

## Notes

- `std.certs` gives root pools: the system's (`roots()`) or the ones built into Bnlang (`builtIn()`).
- `x509.verify` checks the name, the dates and the signatures up to a root.
- Revocation (OCSP, CRLs) is not checked.

## See also

- [`core.tls`](core-tls.md)
- [`std.tls`](std-tls.md)
- [All modules](../library.md)
