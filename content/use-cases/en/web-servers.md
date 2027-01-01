# Web development

Build web servers and APIs, call other services, and work with databases.

## What you get

- `std.http` has an HTTP client and server, with TLS for `https://`, a router, middleware,
  streamed bodies and server-sent events.
- Packages for WebSocket, PostgreSQL, MySQL, SQLite and MongoDB.
- Async code waits with the system's fastest method (epoll, kqueue, I/O completion ports), so
  one program can hold thousands of connections. Threads work too.

## Try it

```bnl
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

## Read more

- [Packages](/packages/): databases, WebSocket and more.
- [Programs talking together](/docs/guides/ipc/)
