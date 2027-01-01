# core.hash

Hash values: a number computed from a value, the same for equal values. `Map` uses them.

## Example

```
import core.hash
import core.hash { Hash }

struct Point {
    x: int
    y: int
}

implement Hash for Point {
    function hash(self): u64 {
        return hash.combine(hash.hashNumber(self.x as u64), hash.hashNumber(self.y as u64))
    }
}

function main() {
    let a = Point { x: 1, y: 2 }
    let b = Point { x: 1, y: 2 }
    println(a.hash() == b.hash())
    println(hash.hashBytes("rice".bytes()) == hash.hashBytes("rice".bytes()))
}
```

```
true
true
```

## Notes

- Numbers, `bool`, `char` and text have `Hash`; for `Map` keys the compiler makes it for structs and enums.
- Implement it yourself to choose which fields count; `combine` joins two hashes.

## See also

- [`Map`](../builtins/map.md)
- [All modules](../library.md)
