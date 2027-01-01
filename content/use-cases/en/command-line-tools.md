# Command-line tools

Build one small program with nothing else to install, for Windows, Linux and macOS.

## What you get

- `bnl build` makes a single executable. It needs no runtime and no other files.
- Build for another system from the one you are on, with `--target`.
- The library reads and writes files and folders, parses arguments, runs other programs, and
  handles JSON, regular expressions, ZIP and TAR files, and time zones.

## Try it

```bnl
import std.args
import std.fs

// upper: print a file in capital letters
//     upper notes.txt
function main() {
    var a = args.parse()
    for file in a.rest().items() {
        let text = fs.readFile(file.text()) or err {
            eprintln("upper: {err}")
            continue
        }
        print(text.text().toUpper())
    }
}
```

```bash
bnl build --release upper.bnl
```

## Read more

- [Programs and the bnl tool](/docs/guides/tools/)
