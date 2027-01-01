# core.regex

Regular expressions, in time linear in the text.

## Example

```
import core.regex { Regex }

function main(): ! {
    let re = Regex.new(r"(\d{4})-(\d{2})-(\d{2})")?
    if let c = re.captures("on 2026-12-30") {
        println("year {c.text(1)}, day {c.text(3)}")
    }
    println(re.replaceAll("2026-12-30", "$3/$2/$1"))
}
```

```
year 2026, day 30
30/12/2026
```

## Notes

- No pattern can make a search slow, so patterns from users are safe.
- Works on whole characters: `[\u{0980}-\u{09FF}]+` matches Bangla.
- Back references and look-around are not supported.

## See also

- [All modules](../library.md)
