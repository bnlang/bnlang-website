# core.tls

TLS 1.3, client and server, without input or output of its own: it takes the bytes that came and gives the bytes to send.

## Example

How it is used, from the module's own description:

```
var c = Connection.new("example.com", &alpn, true, now, randomBytes)?
send(c.takeOutput())                         // the ClientHello
while !c.isConnected() {
    c.receive(bytesFromServer, &roots)?    // checks the certificate, the handshake
    send(c.takeOutput())
}
c.write("GET / HTTP/1.1 ...".bytes())?    // encrypted into the output
```

## Notes

- So it works over any transport, with or without an operating system.
- Most programs use `std.tls` or `std.http`, which put it on TCP.

## See also

- [`std.tls`](std-tls.md)
- [`core.x509`](core-x509.md)
- [All modules](../library.md)
