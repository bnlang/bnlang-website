# Modules and packages

A program can be split into files. Each file is a **module**; `import` uses one, and `public` marks what other files may use.

## A program of two files

`bnl new shop` makes the folder. Next to `main.bnl`, write `prices.bnl`:

```
// Prices of the shop, in taka
public function priceOf(item: &str): int? {
    if item == "rice" { return 70 }
    if item == "lentils" { return 120 }
    return null
}

public function withVat(price: int): int {
    return price + price * 15 / 100
}
```

A file of the program is `app.<name>`:

```
import app.prices

function main() {
    if let p = prices.priceOf("rice") {
        println("rice: {p}, with VAT: {prices.withVat(p)}")
    }
    if prices.priceOf("fish") == null {
        println("no fish today")
    }
}
```

```
bnl run
```

```
rice: 70, with VAT: 80
no fish today
```

## Packages

A package is code from another repository. `bnl add` puts it in `bnl.toml`, and it is imported by its name:

```
bnl add https://github.com/bnlang/postgres
```

## Exercises

1. Move the functions of an earlier chapter's program into a file of their own.
2. Find a package on the Packages page and read its README.

Next: files, to keep data after the program ends.
