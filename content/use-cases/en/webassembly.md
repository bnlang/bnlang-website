# WebAssembly

Build a `.wasm` program for a WASI runtime or a web page.

## What you get

- `--target wasm32-wasi` builds a `.wasm` file that runs in wasmtime or any WASI runtime.
- For a web page, bnl writes a small script beside it that loads the program; the page and
  the program can call each other.
- `bnl test --target wasm32-wasi` runs a program's tests in the runtime.

## Try it

```bnl
function main() {
    println("Hello from WebAssembly")
}
```

```bash
bnl run --target wasm32-wasi hello.bnl
```

## Read more

- [WebAssembly](/docs/guides/webassembly/)
