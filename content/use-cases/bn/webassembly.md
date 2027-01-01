# WebAssembly {#webassembly}

একটি WASI রানটাইম বা ওয়েব পেজের জন্য `.wasm` প্রোগ্রাম বানান।

## যা পাবেন {#what-you-get}

- `--target wasm32-wasi` একটি `.wasm` ফাইল বানায়, যা wasmtime বা যেকোনো WASI রানটাইমে চলে।
- ওয়েব পেজের জন্য bnl পাশে একটি ছোট স্ক্রিপ্ট লিখে দেয়, যা প্রোগ্রামটি লোড করে; পেজ ও প্রোগ্রাম একে
  অপরকে কল করতে পারে।
- `bnl test --target wasm32-wasi` রানটাইমেই প্রোগ্রামের টেস্ট চালায়।

## চালিয়ে দেখুন {#try-it}

```bnl
ফাংশন main() {
    লাইনলিখুন("Hello from WebAssembly")
}
```

```bash
bnl run --target wasm32-wasi hello.bnl
```

## আরও পড়ুন {#read-more}

- [WebAssembly](/docs/guides/webassembly/)
