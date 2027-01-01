# interface

`interface` (Bangla: `ইন্টারফেস`) names methods that several types can have.

## Form

```
interface Name {
    function method(self): Type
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

- A type gets the methods with [`implement`](implement.md).
- A function can take any type with an interface: `function show[T: Greet](x: &T)`.

## See also

- [`implement`](implement.md)
- [`struct`](struct.md)
- [Keywords](../keywords.md)
