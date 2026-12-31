import type { ReactNode } from "react";

interface RichDescriptionProps {
  text: string;
}

function renderInline(line: string): ReactNode[] {
  // Lightweight safe renderer for **bold** and `inline code` without innerHTML.
  const parts = line.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-semibold text-slate-100">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={idx}
          className="rounded border border-white/10 bg-white/[0.06] px-1.5 py-0.5 font-mono text-[0.86em] text-cyan-300"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

type NodeBlock =
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "p"; text: string };

/**
 * Parses markdown-lite line-by-line so headings immediately followed by a single
 * newline (`## Heading\nBody text`) render as distinct headings, paragraphs, and lists.
 */
function parseBlocks(text: string): NodeBlock[] {
  const lines = text.replace(/\r\n/g, "\n").split("\n");
  const blocks: NodeBlock[] = [];
  let listBuffer: string[] = [];
  let paraBuffer: string[] = [];

  const flushList = () => {
    if (listBuffer.length > 0) {
      blocks.push({ type: "ul", items: listBuffer });
      listBuffer = [];
    }
  };

  const flushPara = () => {
    if (paraBuffer.length > 0) {
      blocks.push({ type: "p", text: paraBuffer.join(" ") });
      paraBuffer = [];
    }
  };

  for (const raw of lines) {
    const line = raw.trim();

    if (!line) {
      flushList();
      flushPara();
      continue;
    }

    if (line.startsWith("### ")) {
      flushList();
      flushPara();
      blocks.push({ type: "h3", text: line.slice(4).trim() });
      continue;
    }

    if (line.startsWith("## ")) {
      flushList();
      flushPara();
      blocks.push({ type: "h2", text: line.slice(3).trim() });
      continue;
    }

    if (line.startsWith("- ") || line.startsWith("• ")) {
      flushPara();
      listBuffer.push(line.replace(/^(-|•)\s+/, ""));
      continue;
    }

    flushList();
    paraBuffer.push(line);
  }

  flushList();
  flushPara();
  return blocks;
}

export function RichDescription({ text }: RichDescriptionProps) {
  const blocks = parseBlocks(text);

  return (
    <div className="space-y-4 text-[15px] leading-relaxed text-slate-300 sm:text-base">
      {blocks.map((block, idx) => {
        if (block.type === "h2") {
          return (
            <h2
              key={idx}
              className="pt-4 font-display text-xl font-semibold tracking-tight text-white first:pt-0 sm:text-2xl"
            >
              {block.text}
            </h2>
          );
        }

        if (block.type === "h3") {
          return (
            <h3
              key={idx}
              className="pt-2 font-display text-lg font-semibold text-slate-100"
            >
              {block.text}
            </h3>
          );
        }

        if (block.type === "ul") {
          return (
            <ul key={idx} className="space-y-2.5 py-1 pl-1">
              {block.items.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span
                    className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400"
                    aria-hidden="true"
                  />
                  <span>{renderInline(item)}</span>
                </li>
              ))}
            </ul>
          );
        }

        return <p key={idx}>{renderInline(block.text)}</p>;
      })}
    </div>
  );
}
