# core.json

JSON: reading text into a `Value`, building values, and writing them back.

## Example

```
import core.json

function main(): ! {
    let v = json.parse("{{\"name\": \"Mina\", \"age\": 12}}")?
    println(v.get("name").text())
    if let age = v.get("age").asInt() { println(age + 1) }

    var out = json.object()
    out.set("ok", json.boolean(true))
    out.set("count", json.integer(3))
    println(out.toJson())
}
```

```
Mina
13
{"ok":true,"count":3}
```

## Notes

- `get` on something missing gives a null value, never a crash, so paths can be chained.
- Errors say where: `line 3, column 14: expected ',' or '}'`.
- In a text literal, `{{` is a `{`.

## See also

- [All modules](../library.md)
