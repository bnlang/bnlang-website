# @hidden

`@hidden` (Bangla: `@গোপন`) hides a field when its struct is printed: it shows as `***`.

## Form

```
@hidden
field: Type
```

## Example

```
struct Login {
    user: &str
    @hidden
    password: &str
}

function main() {
    let login = Login { user: "mina", password: "secret" }
    println(login)
    println(login.password.len())
}
```

```
Login { user: mina, password: *** }
6
```

## Notes

- The field itself is not changed; only its printed form.
- Use it for passwords, keys and tokens, so they do not end up in logs.

## See also

- [Printing values](../basics/printing.md)
- [All attributes](../attributes.md)
