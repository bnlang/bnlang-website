# Automation and scripts

Automate build steps, file processing and other routine jobs, in the same language as your
programs.

## What you get

- `bnl run` builds and runs a `.bnl` file in one step, so a script needs no project.
- `std.process` starts other programs, with their arguments, folder, environment, input and
  a time limit, and reads what they print.
- The library reads and writes files and folders, and handles JSON, regular expressions, ZIP
  and TAR files, and dates and times.
- Errors are values: a failed step stops the script with a clear message, never silently.

## Try it

```bnl
import std.fs
import std.process { Command }

// release: run the tests, then build the program for three systems into dist/
function main(): ! {
    if Command.new("bnl").arg("test").status()? != 0 {
        return error("the tests failed")
    }
    fs.createDirAll("dist")?
    for target in ["x86_64-windows", "x86_64-linux", "arm64-macos"] {
        let out = string.from("dist/app-{target}")
        Command.new("bnl").args(&["build", "--release", "--target", target]).arg("-o").arg(out.text()).arg("main.bnl").status()?
        println("built {out}")
    }
}
```

```bash
bnl run release.bnl
```

## Read more

- [Programs and the bnl tool](/docs/guides/tools/)
- [The foundation library](/docs/guides/foundation/)
