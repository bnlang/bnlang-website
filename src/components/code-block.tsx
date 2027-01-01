import { CopyButton } from "@/components/copy-button";
import { cn } from "@/lib/utils";
import { highlight, type CodeLanguage } from "@/lib/highlight";

interface CodeBlockProps {
  code: string;
  lang: CodeLanguage;
  copyLabels?: { copy: string; copied: string }; // a copy button, when given
  dark?: boolean; // dark in both themes
  className?: string;
}

// A block of code, colored while the site is built.
export async function CodeBlock({ code, lang, copyLabels, dark, className }: CodeBlockProps) {
  const html = await highlight(code, lang);
  return (
    <div className={cn("group relative overflow-hidden rounded-lg border", dark && "code-dark", className)}>
      {/* the HTML comes from Shiki, from code in this repo */}
      <div dangerouslySetInnerHTML={{ __html: html }} />
      {copyLabels && <CopyButton text={code} labels={copyLabels} className="absolute top-2 right-2" />}
    </div>
  );
}
