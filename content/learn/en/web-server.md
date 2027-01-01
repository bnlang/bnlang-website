# A web server

`std.http` has a web server: a function that takes a request and gives a response.

## Hello from the server

`serveThreads` answers each connection in its own thread.

```
// A web server: one thread per connection
import std.http

function hello(req: &http.Request): http.Response {
    if req.path() == "/" {
        return http.Response.plain(200, "Hello from Bnlang!")
    }
    return http.Response.notFound()
}

function main(): ! {
    var server = http.Server.bind("127.0.0.1:8080")?
    println("Listening on http://127.0.0.1:8080")
    server.serveThreads(() => http.handlerOf(hello))?
}
```

Run it, then open http://127.0.0.1:8080 in a browser, or:

```
curl http://127.0.0.1:8080/
```

```
Hello from Bnlang!
```

## Exercises

1. Add a page at `/time` that answers with the current time (std.time).
2. Answer `/hello/Mina` with `Hello, Mina!`.

Next: a microcontroller.
