# Enums

An **enum** is a value that is one of several **variants**, and each variant can carry its own data. `match` handles each one.

## Variants and match

`match` must cover every variant, so a new one cannot be forgotten.

```
enum Payment {
    Cash
    Card(last4: &str)
    Mobile(number: &str)
}

function describe(p: &Payment): string {
    return match p {
        .Cash => string.from("cash")
        .Card(last4) => string.from("card ending {last4}")
        .Mobile(number) => string.from("mobile {number}")
    }
}

function main() {
    let payments = [Payment.Cash, Payment.Card("4242"), Payment.Mobile("01700000000")]
    for p in payments {
        println(describe(&p))
    }
}
```

```
cash
card ending 4242
mobile 01700000000
```

## Exercises

1. Make an enum `Light` with `Red`, `Yellow` and `Green`, and a function that says what a driver does for each.
2. Add a variant `Blinking(seconds: int)` and handle it.

Next: errors, for work that can fail.
