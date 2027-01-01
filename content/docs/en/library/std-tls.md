# std.tls

TLS over TCP: an encrypted, checked connection, as `https://` uses.

## Example

```
import core.io { writeText }
import std.tls

function main(): ! {
    let config = tls.Config.new()
    var s = tls.connect("example.com:443", &config)?
    writeText(&mut s, "HEAD / HTTP/1.1\r\nHost: example.com\r\nConnection: close\r\n\r\n")?
    s.close()
}
```

It connects to example.com, so it needs the network; it prints nothing.

## Notes

- Make one `Config` and use it for many connections: reading the system's roots takes a few milliseconds.
- `tls.ServerConfig.load` and `tls.accept` make a server.

## See also

- [`core.tls`](core-tls.md)
- [`std.http`](std-http.md)
- [All modules](../library.md)
