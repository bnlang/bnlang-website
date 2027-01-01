// Bnlang's keywords, Bangla and English, faintly behind the hero (decoration only). Fewer on
// small screens, where the text takes the whole width.
const WORDS: { text: string; at: string; size: string; tone: "green" | "red"; wide?: boolean }[] = [
  { text: "যদি", at: "top-[8%] left-[3%]", size: "text-5xl", tone: "green" },
  { text: "নাহলে", at: "top-[70%] left-[6%]", size: "text-4xl", tone: "red" },
  { text: "ফাংশন", at: "top-[12%] left-[44%]", size: "text-3xl", tone: "red", wide: true },
  { text: "ফেরত", at: "bottom-[6%] left-[38%]", size: "text-4xl", tone: "green", wide: true },
  { text: "প্রতি", at: "top-[4%] right-[6%]", size: "text-4xl", tone: "green" },
  { text: "যতক্ষণ", at: "bottom-[4%] right-[4%]", size: "text-3xl", tone: "red" },
  { text: "if", at: "top-[42%] left-[1%]", size: "text-3xl", tone: "red", wide: true },
  { text: "else", at: "bottom-[16%] left-[22%]", size: "text-2xl", tone: "green", wide: true },
  { text: "function", at: "top-[30%] left-[30%]", size: "text-2xl", tone: "green", wide: true },
  { text: "return", at: "top-[56%] right-[2%]", size: "text-2xl", tone: "green", wide: true },
  { text: "ধরি", at: "top-[24%] right-[1%]", size: "text-3xl", tone: "red", wide: true },
  { text: "match", at: "bottom-[30%] left-[46%]", size: "text-2xl", tone: "red", wide: true },
];

export function HeroKeywords() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden select-none">
      {WORDS.map((w) => (
        <span
          key={w.text}
          className={[
            "absolute font-mono font-semibold",
            w.at,
            w.size,
            w.tone === "green" ? "text-bd-green/[0.07] dark:text-[#3fb88a]/[0.07]" : "text-bd-red/[0.06] dark:text-[#f26b5f]/[0.07]",
            w.wide ? "hidden lg:block" : "",
          ].join(" ")}
        >
          {w.text}
        </span>
      ))}
    </div>
  );
}
