# implement

`implement` (Bangla: `প্রয়োগ`) gives a type the methods of an interface.

## Form

```
implement Interface for Type {
    function method(self): Type { ... }
}
```

## Example

```
interface Greet {
    function hello(self): string
}

struct Person {
    name: &str
}

implement Greet for Person {
    function hello(self): string {
        return string.from("Hello, {self.name}!")
    }
}

function main() {
    let p = Person { name: "Mina" }
    println(p.hello())
}
```

```
Hello, Mina!
```

## Notes

- Built-in types can have interfaces too: `implement Shape for f64`.
- `for` here has its own Bangla spelling: `জন্য`.

## See also

- [`interface`](interface.md)
- [Keywords](../keywords.md)
