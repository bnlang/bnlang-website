# std.http

HTTP/1.1: a client (`http://` and `https://`) and a server.

## Example

```
import std.http
import std.thread

function hello(req: &http.Request): http.Response {
    if req.path() == "/" { return http.Response.plain(200, "hello") }
    return http.Response.notFound()
}

function main(): ! {
    var server = http.Server.bind("127.0.0.1:8090")?
    thread.spawn(move () => { server.serveThreads(() => http.handlerOf(hello)) or { } })
    let res = http.get("http://127.0.0.1:8090/")?
    println("{res.status} {res.text()?}")
}
```

```
200 hello
```

## Notes

- A server is a function from a request to a response.
- `serveThreads` answers each connection in its own thread; `Router` matches paths.

## See also

- [`std.net`](std-net.md)
- [`std.tls`](std-tls.md)
- [A web server](/learn/web-server/)
- [All modules](../library.md)
