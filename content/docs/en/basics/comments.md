# Comments and statements

How a program is laid out: comments, statements, and where a statement ends.

## Comments

`//` starts a comment that runs to the end of the line. `/* ... */` is a block comment: it
can span lines, and one can sit inside another.

```
// A line comment
/* A block comment
   /* inside another */ */
```

Comments are for the reader; the compiler skips them. In Bangla code they can be written in
Bangla too.

## Statements

A statement is one step: a `let`, a call, an assignment. A line break ends it, so no `;` is
needed. `;` puts two statements on one line.

```
// The total of a small bill
/* A block comment can span lines.
   /* and contain another one */ */
function main() {
    let price = 120
    let tax = 18
    let total = price +
        tax
    println("Total: {total}")   // a line break ends the statement
    let a = 1; let b = 2        // `;` puts two on one line
    println(a + b)
}
```

```
Total: 138
3
```

## Going on to the next line

A statement goes on to the next line when the line ends with an operator, `,`, `.`, `(`,
`[`, `{` or `=>`, or when it is inside `( )` or `[ ]`:

```
let total = price +
    tax
let p = Point.new(
    1, 2)
```

Put the operator at the end of the line, not at the start of the next: a line that ends
without one ends the statement.

## Blocks

`{ ... }` groups statements: the body of a function, an `if`, a loop. Its braces are always
written, even around one statement. A variable made in a block lasts until the block's end.

## See also

- [Variables and constants](variables.md)
- [Keywords](../keywords.md)
