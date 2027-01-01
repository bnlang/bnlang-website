# core.json {#corejson}

JSON: লেখা থেকে একটি `Value` পড়া, মান তৈরি করা, আর আবার লেখা।

## উদাহরণ {#example}

```
আমদানি core.json

ফাংশন main(): ! {
    ধরি v = json.parse("{{\"name\": \"Mina\", \"age\": 12}}")?
    লাইনলিখুন(v.get("name").text())
    যদি ধরি age = v.get("age").asInt() { লাইনলিখুন(age + 1) }

    চলক out = json.object()
    out.set("ok", json.boolean(সত্য))
    out.set("count", json.integer(3))
    লাইনলিখুন(out.toJson())
}
```

```
Mina
13
{"ok":সত্য,"count":3}
```

## লক্ষ করুন {#notes}

- না-থাকা কিছুর ওপর `get` একটি null মান দেয়, কখনো crash নয়, তাই পথ জুড়ে জুড়ে লেখা যায়।
- ত্রুটি জায়গাটি বলে: `line 3, column 14: expected ',' or '}'`।
- লেখার লিটারালে `{{` হলো একটি `{`।

## আরও দেখুন {#see-also}

- [সব মডিউল](../library.md)
