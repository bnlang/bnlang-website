# Your first program

In this chapter you write a program, run it, and see what each part of it does. You need
Bnlang installed: if `bnl --version` in a terminal prints a version, you are ready. If not,
see the [download page](/download/).

## Write it

Make a folder for your programs, and in it a file named `hello.bnl` with this text:

```
function main() {
    println("Hello, world!")
}
```

Any text editor will do. VS Code with the Bnlang extension colors the code and shows
mistakes as you type.

## Run it

Open a terminal in that folder and type:

```
bnl run hello.bnl
```

```
Hello, world!
```

That is a program. `bnl run` did two things: it **compiled** the program (turned the text
into instructions the computer runs) and then **ran** it.

## What each part means

```
function main() {
    println("Hello, world!")
}
```

- `function main()` starts a function named `main`. A function is a named piece of code.
  Every program starts at its `main`.
- `{` and `}` hold the function's code, its **body**.
- `println(...)` prints what is inside the brackets, then goes to a new line.
- `"Hello, world!"` is **text**. Text is written between `"` marks.

The four spaces before `println` are not required, but they show that the line is inside
the function. `bnl fmt` lays out code this way for you.

## More lines

A function runs its lines from top to bottom:

```
function main() {
    println("Hello, world!")
    println("I am learning Bnlang.")
    print("This stays ")
    print("on one line.")
    println("")
}
```

```
Hello, world!
I am learning Bnlang.
This stays on one line.
```

`print` prints without going to a new line; `println("")` just ends the line.

## Comments

Text after `//` is a **comment**: notes for people, which the computer skips.

```
// My first program
function main() {
    println("Hello, world!")   // this line greets
}
```

## The same program in Bangla

Every keyword and library name has a Bangla spelling. This is the same program:

```
ফাংশন main() {
    লাইনলিখুন("Hello, world!")
}
```

You can write in English, in Bangla, or mix them. `bnl translate --to bn hello.bnl` shows
your file in Bangla, and `--to en` in English.

## When something is wrong

Misspell `println`:

```
function main() {
    printn("Hello, world!")
}
```

`bnl run hello.bnl` does not run it, and says what is wrong and where:

```
error: cannot find function `printn`
 --> hello.bnl:2:5
  |
2 |     printn("Hello, world!")
  |     ^^^^^^
```

`2:5` is line 2, column 5, and `^^^^^^` marks the place. Mistakes are a normal part of
programming: read the message, fix the line, and run again.

## Make a program

Instead of a single file, `bnl new` makes a folder with everything a program needs:

```
bnl new greeting
cd greeting
bnl run
```

Inside the folder, `bnl run` needs no file name: it runs `main.bnl`.

## Exercises

1. Make the program print your name on one line and your city on the next.
2. Print a small box made of `*` characters, five lines high.
3. Write the program with Bangla keywords, run it, then turn it into English with
   `bnl translate --to en`.

Next: values and variables, to make the program remember and compute things.
