# Examples

Small complete programs. Save one in a file, such as `main.bnl`, and run it with
`bnl run main.bnl`.

## Greeting

Asks for a name and greets it.

```
import std.io

function main() {
    print("Your name: ")
    let name = io.readLine() or { string.from("friend") }
    println("Hello, {name}!")
}
```

`io.readLine()` gives a `string?`: the line, or `null` when there is nothing more to read.
`or { ... }` gives the value to use then.

## Multiplication table

```
function main() {
    let n = 7
    for i in 1..=10 {
        println("{n} x {i} = {n * i}")
    }
}
```

## Shopping list

A struct, a list of them, and a total.

```
struct Item {
    name: &str
    price: int
    count: int

    function cost(self): int {
        return self.price * self.count
    }
}

function main() {
    let items: List[Item] = [
        Item { name: "rice", price: 80, count: 5 },
        Item { name: "lentils", price: 120, count: 2 },
        Item { name: "oil", price: 190, count: 1 },
    ]
    var total = 0
    for item in items {
        println("{item.name}: {item.cost()}")
        total += item.cost()
    }
    println("total: {total}")
}
```

## Counting words in a file

Reads a file and counts its lines and words. The file may be missing, so `main` may fail
(`: !`), and `?` passes the error on.

```
import std.fs

function main(): ! {
    let text = fs.readFile("notes.txt")?
    var lines = 0
    var words = 0
    var inWord = false
    for c in text.text().chars() {
        if c == '\n' { lines += 1 }
        let space = c == ' ' || c == '\n' || c == '\t'
        if !space && !inWord { words += 1 }
        inWord = !space
    }
    println("{lines} lines, {words} words")
}
```

## A web server

Answers every request at <http://127.0.0.1:8080/>.

```
import std.http

function hello(req: &http.Request): http.Response {
    if req.path() == "/" {
        return http.Response.plain(200, "Hello from Bnlang")
    }
    return http.Response.notFound()
}

function main(): ! {
    var server = http.Server.bind("127.0.0.1:8080")?
    println("listening on http://127.0.0.1:8080/")
    server.serve(hello)?
}
```
