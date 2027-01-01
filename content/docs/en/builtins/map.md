# Map

Values found by a key.

## Methods

| | Bangla | |
|---|---|---|
| `map[key] = value` |  | sets a value |
| `map[key]` |  | the value, or `null` |
| `map.set(key, value)` | `রাখুন` | sets a value |
| `map.getOr(key, default)` |  | the value, or `default` |
| `map.has(key)` | `আছে` | whether the key is there |
| `map.remove(key)` | `মুছুন` | takes the key out |
| `map.keys()`, `map.values()` | `চাবিগুলো`, `মানগুলো` | all keys, all values |
| `map.len()` |  | how many keys |

## Example

```
function main() {
    var stock: Map[&str, int] = [:]
    stock["rice"] = 40
    stock["lentils"] = 12
    stock.set("fish", 5)

    println(stock["rice"] or { 0 })
    println(stock.getOr("salt", 0))
    println(stock.has("fish"))
    stock.remove("fish")
    println("{stock.len()} items")
}
```

```
40
0
true
2 items
```

## Notes

- `[:]` makes an empty map where the type says `Map`; `["a": 1]` one with items.
- Keys can be numbers, characters, `bool`, text, and structs and enums made of them.

## See also

- [`List`](list.md)
- [`T?`](optional.md)
- [All builtins](../builtins.md)
