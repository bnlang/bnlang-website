# std.net

Networking: TCP, UDP, local sockets and name lookups.

## Example

```
import core.io { BufferedReader, writeText }
import std.net { TcpListener, TcpStream }
import std.thread

function serveOne(server: &mut TcpListener): ! {
    var client = server.accept()?
    writeText(&mut client, "hello over TCP\n")?
}

function main(): ! {
    var server = TcpListener.bind("127.0.0.1:0")?
    let address = server.localAddress()?
    let t = thread.spawn(move () => { serveOne(&mut server) or { } })
    let conn = TcpStream.connect("{address}")?
    var reply = BufferedReader.new(conn)
    var line = string.new()
    if reply.readLine(&mut line)? { println(line) }
    t.join()
}
```

```
hello over TCP
```

## Notes

- Addresses are `host:port`: `example.com:443`, `[::1]:8080`; port 0 picks a free one.
- Connections are `core.io` Readers and Writers.

## See also

- [`std.http`](std-http.md)
- [`core.io`](core-io.md)
- [All modules](../library.md)
