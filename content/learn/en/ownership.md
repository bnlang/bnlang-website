# Ownership and borrowing

Every value has one **owner**, and it is freed when its owner goes away. Others can **borrow** it with `&`, without taking it.

## Borrowing and moving

`shout(&name)` borrows `name`, so it can still be used. `let other = name` **moves** it: `other` is the owner now.

```
function shout(text: &str): string {
    return string.from("{text}!")
}

function main() {
    let name = string.from("Mina")
    println(shout(&name))
    println(name)

    let other = name
    println(other)
}
```

```
Mina!
Mina
Mina
```

## Used after a move

Using a value after it moved is caught while compiling:

```
function main() {
    let name = string.from("Mina")
    let other = name
    println(name)
}
```

```
error: `name` is used after it was moved
 --> main.bnl:4:13
  |
3 |     let other = name
  |                 ---- moved here
4 |     println(name)
  |             ^^^^ used here after the move
  = note: `string` is not Copy, so using it moves it
  = help: to keep using `name`, move a copy of it: `name.copy()`
```

## Borrowing to change

`&mut` lends a value to change it.

```
function addItem(list: &mut List[&str], item: &str) {
    list.push(item)
}

function main() {
    var shopping: List[&str] = []
    addItem(&mut shopping, "rice")
    addItem(&mut shopping, "lentils")
    println(shopping)
}
```

```
[rice, lentils]
```

## Exercises

1. Write a function that takes `&List[int]` and gives its sum, then print the list after calling it.
2. Write a function that takes `&mut List[int]` and doubles every item.

Next: modules and packages, to split a program into files.
