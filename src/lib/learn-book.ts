import { makeBook } from "@/lib/book";
import { page } from "@/lib/nav";

// The Learn course: chapters read in order, from a first program to a project of your own.
// Each is content/learn/<locale>/<slug>.md; a chapter not written yet is shown greyed.
export const LEARN = makeBook("learn", [
  {
    id: "first-steps",
    title: { en: "First steps", bn: "প্রথম ধাপ" },
    items: [
      page("first-program", "1. Your first program", "১. আপনার প্রথম প্রোগ্রাম"),
      page("values", "2. Values and variables", "২. মান ও ভেরিয়েবল"),
      page("decisions", "3. Decisions", "৩. সিদ্ধান্ত"),
      page("loops", "4. Loops", "৪. লুপ"),
      page("functions", "5. Functions", "৫. ফাংশন"),
    ],
  },
  {
    id: "organizing",
    title: { en: "Organizing data", bn: "ডেটা সাজানো" },
    items: [
      page("lists-and-maps", "6. Lists and maps", "৬. লিস্ট ও ম্যাপ"),
      page("structs", "7. Structs", "৭. স্ট্রাক্ট"),
      page("enums", "8. Enums", "৮. এনাম"),
      page("errors", "9. Errors", "৯. ত্রুটি"),
      page("ownership", "10. Ownership and borrowing", "১০. মালিকানা ও ধার"),
    ],
  },
  {
    id: "real-programs",
    title: { en: "Real programs", bn: "আসল প্রোগ্রাম" },
    items: [
      page("modules", "11. Modules and packages", "১১. মডিউল ও প্যাকেজ"),
      page("files", "12. Files", "১২. ফাইল"),
      page("tests", "13. Tests", "১৩. পরীক্ষা"),
      page("threads", "14. Threads", "১৪. থ্রেড"),
      page("web-server", "15. A web server", "১৫. একটি ওয়েব সার্ভার"),
      page("microcontroller", "16. A microcontroller", "১৬. একটি মাইক্রোকন্ট্রোলার"),
      page("project", "17. A project of your own", "১৭. আপনার নিজের প্রজেক্ট"),
    ],
  },
]);
