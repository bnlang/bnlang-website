"use client";

import { useEffect } from "react";

// Makes the copy buttons of the Docs and Learn pages' code blocks work (lib/markdown puts them in
// the HTML): a click copies the text of the block's <pre>.
export function CodeCopy() {
  useEffect(() => {
    const timers = new WeakMap<HTMLButtonElement, number>();
    async function onClick(event: MouseEvent) {
      const button = (event.target as Element | null)?.closest<HTMLButtonElement>("button.code-copy");
      const pre = button?.parentElement?.querySelector("pre");
      if (!button || !pre) return;
      await navigator.clipboard.writeText(pre.textContent ?? "");
      const { copy = "", copied = "" } = button.dataset;
      button.dataset.state = "copied";
      button.ariaLabel = copied;
      button.title = copied;
      window.clearTimeout(timers.get(button));
      timers.set(
        button,
        window.setTimeout(() => {
          delete button.dataset.state;
          button.ariaLabel = copy;
          button.title = copy;
        }, 2000),
      );
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
