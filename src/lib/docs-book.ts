// The docs' outline: every page, in reading order, with its name in the sidebar. A page
// not written yet (no content/docs/en/<slug>.md) is listed without a link, so the outline
// shows what is coming. To add a page: write its Markdown file; to add a name: add it here.

import { makeBook } from "@/lib/book";
import { page, type NavItem } from "@/lib/nav";

// Pages named by code: [English, Bangla] (the same when there is no Bangla name).
function codePages(folder: string, names: [string, string, string?][]): NavItem[] {
  return names.map(([en, bn, slug]) => ({
    slug: `${folder}/${slug ?? en.replace(/[^\w.-]/g, "").toLowerCase()}`,
    title: { en, bn },
    code: true,
  }));
}

// The library's modules, as the docs list them (the home page shows them too).
export const LIBRARY_MODULES = [
  "core.text", "core.math", "core.json", "core.regex", "core.io", "core.bytes", "core.encoding",
  "core.hash", "core.compress", "core.tar", "core.atomic", "core.tls", "core.x509",
  "std.fs", "std.path", "std.io", "std.env", "std.process", "std.command", "std.args",
  "std.time", "std.random", "std.thread", "std.task", "std.net", "std.signal", "std.http",
  "std.tls", "std.zip", "std.term", "std.test",
];

export const DOCS = makeBook("docs", [
  {
    id: "start",
    title: { en: "Start here", bn: "এখান থেকে শুরু" },
    items: [
      page("introduction", "Introduction", "ভূমিকা"),
      page("usage", "Usage", "ব্যবহার"),
      page("examples", "Examples", "উদাহরণ"),
    ],
  },
  {
    id: "basics",
    title: { en: "Basics", bn: "মৌলিক বিষয়" },
    items: [
      page("basics/comments", "Comments and statements", "মন্তব্য ও স্টেটমেন্ট"),
      page("basics/literals", "Literals", "লিটারাল"),
      page("basics/variables", "Variables and constants", "ভেরিয়েবল ও ধ্রুবক"),
      page("basics/types", "Types", "টাইপ"),
      page("basics/printing", "Printing values", "মান লেখা"),
    ],
  },
  {
    id: "keywords",
    title: { en: "Keywords", bn: "কি-ওয়ার্ড" },
    items: [
      page("keywords", "All keywords", "সব কি-ওয়ার্ড", [
        ...codePages("keywords", [
          ["function", "ফাংশন"], ["let", "ধরি"], ["var", "চলক"], ["const", "ধ্রুবক"],
          ["static", "স্থির"], ["struct", "গঠন"], ["enum", "গণন"], ["interface", "ইন্টারফেস"],
          ["implement", "প্রয়োগ"], ["type", "প্রকার"], ["public", "প্রকাশ্য"], ["import", "আমদানি"],
          ["extern", "বাহ্যিক"], ["async", "অসমলয়"], ["if", "যদি"], ["else", "নাহলে"],
          ["match", "মিল"], ["for", "প্রতি"], ["in", "মধ্যে"], ["while", "যতক্ষণ"],
          ["break", "থামুন"], ["continue", "চলুন"], ["return", "ফেরত"], ["await", "অপেক্ষা"],
          ["or", "অথবা"], ["true", "সত্য"], ["false", "মিথ্যা"], ["null", "নাল"],
          ["self", "নিজ"], ["Self", "নিজধরন", "self-type"], ["mut", "পরিবর্তনশীল"], ["move", "সরান"],
          ["unsafe", "অনিরাপদ"], ["as", "যেমন"],
        ]),
      ]),
    ],
  },
  {
    id: "operators",
    title: { en: "Operators", bn: "অপারেটর" },
    items: [
      page("operators", "All operators", "সব অপারেটর", [
        page("operators/arithmetic", "Arithmetic", "গাণিতিক"),
        page("operators/comparison", "Comparison", "তুলনা"),
        page("operators/logic", "Logic", "যুক্তি"),
        page("operators/bits", "Bits", "বিট"),
        page("operators/assignment", "Assignment", "মান দেওয়া"),
        page("operators/ranges", "Ranges", "রেঞ্জ"),
        page("operators/errors", "Errors: ? and or", "ত্রুটি: ? ও or"),
        page("operators/references", "References: & and *", "রেফারেন্স: & ও *"),
      ]),
    ],
  },
  {
    id: "globals",
    title: { en: "Globals", bn: "সবখানে পাওয়া যায়" },
    items: [
      page("globals", "All globals", "সব গ্লোবাল", [
        ...codePages("globals", [
          ["print", "লিখুন"], ["println", "লাইনলিখুন"], ["eprint", "ত্রুটিলিখুন"],
          ["eprintln", "ত্রুটিলাইনলিখুন"], ["printInt", "printInt"], ["flush", "খালিকরুন"],
          ["error", "ব্যর্থ"], ["panic", "আতঙ্ক"], ["assert", "নিশ্চিতকরুন"],
        ]),
      ]),
    ],
  },
  {
    id: "builtins",
    title: { en: "Builtins", bn: "বিল্ট-ইন" },
    items: [
      page("builtins", "All builtins", "সব বিল্ট-ইন", [
        ...codePages("builtins", [
          ["string", "string"], ["&str", "&str", "str"], ["List", "তালিকা"], ["Map", "অভিধান"],
          ["Error", "Error"], ["T?", "T?", "optional"], ["T!", "T!", "result"],
        ]),
        page("builtins/numbers", "Numbers", "সংখ্যা"),
        page("builtins/arrays", "Arrays and slices", "অ্যারে ও স্লাইস"),
        page("builtins/interfaces", "Display, Eq, Ord, Copy…", "Display, Eq, Ord, Copy…"),
      ]),
    ],
  },
  {
    id: "language",
    title: { en: "Language", bn: "ভাষা" },
    items: [
      page("language/functions", "Functions", "ফাংশন"),
      page("language/structs", "Structs", "স্ট্রাক্ট"),
      page("language/enums", "Enums", "এনাম"),
      page("language/interfaces", "Interfaces", "ইন্টারফেস"),
      page("language/generics", "Generics", "জেনেরিক"),
      page("language/closures", "Closures", "ক্লোজার"),
      page("language/errors", "Errors and null", "ত্রুটি ও নাল"),
      page("language/ownership", "Ownership and borrowing", "মালিকানা ও ধার"),
      page("language/modules", "Files and modules", "ফাইল ও মডিউল"),
      page("language/async", "Async", "অ্যাসিঙ্ক"),
      page("language/threads", "Threads", "থ্রেড"),
    ],
  },
  {
    id: "attributes",
    title: { en: "Attributes", bn: "অ্যাট্রিবিউট" },
    items: [
      page("attributes", "All attributes", "সব অ্যাট্রিবিউট", [
        ...codePages("attributes", [
          ["@test", "@পরীক্ষা"], ["@alias", "@অপরনাম"], ["@hidden", "@গোপন"], ["@notSend", "@অপাঠ্য"],
          ["@os", "@ওএস"], ["@arch", "@আর্কিটেকচার"], ["@chip", "@চিপ"], ["@link", "@লিংক"],
          ["@symbol", "@প্রতীক"], ["@variadic", "@বহুচলক"], ["@export", "@রপ্তানি"], ["@repr", "@বিন্যাস"],
          ["@system", "@সিস্টেম"], ["@interrupt", "@বাধা"],
        ]),
      ]),
    ],
  },
  {
    id: "library",
    title: { en: "Library", bn: "লাইব্রেরি" },
    items: [
      page("library", "All modules", "সব মডিউল", [
        ...codePages(
          "library",
          LIBRARY_MODULES.map((m) => [m, m, m.replace(".", "-")] as [string, string, string]),
        ),
      ]),
    ],
  },
  {
    id: "tools",
    title: { en: "Tools", bn: "টুল" },
    items: [
      page("tools", "The bnl command", "bnl কমান্ড", [
        ...codePages(
          "tools",
          ["new", "run", "build", "test", "check", "fmt", "translate", "bind", "add", "update", "fetch"].map(
            (c) => [`bnl ${c}`, `bnl ${c}`, c] as [string, string, string],
          ),
        ),
      ]),
    ],
  },
  {
    id: "guides",
    title: { en: "Guides", bn: "গাইড" },
    items: [
      page("guides/syntax", "The whole language", "পুরো ভাষা"),
      page("guides/memory", "Memory", "মেমরি"),
      page("guides/tools", "Programs and the bnl tool", "প্রোগ্রাম ও bnl টুল"),
      page("guides/builtins", "Types and the library", "টাইপ ও লাইব্রেরি"),
      page("guides/foundation", "Building a library", "লাইব্রেরি বানানো"),
      page("guides/packages", "Packages", "প্যাকেজ"),
      page("guides/ffi", "C libraries", "C লাইব্রেরি"),
      page("guides/ipc", "Programs talking together", "প্রোগ্রামে প্রোগ্রামে যোগাযোগ"),
      page("guides/microcontrollers", "Microcontrollers", "মাইক্রোকন্ট্রোলার"),
      page("guides/webassembly", "WebAssembly", "WebAssembly"),
    ],
  },
]);
