import { Fragment } from "react";
import { Check } from "lucide-react";
import type { NewsBlock } from "@/lib/content";

/** Inline sederhana: **tebal** → <strong>. Tanpa dangerouslySetInnerHTML. */
function Inline({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <strong key={i} className="font-semibold text-ink">
            {part.slice(2, -2)}
          </strong>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

export function RichContent({ blocks }: { blocks: NewsBlock[] }) {
  return (
    <div className="flex flex-col gap-5 text-body text-ink-muted">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "h2":
            return (
              <h2 key={i} className="mt-3 text-h3 text-ink">
                {block.text}
              </h2>
            );
          case "ul":
            return (
              <ul key={i} className="flex flex-col gap-2.5">
                {block.items.map((item, j) => (
                  <li key={j} className="flex gap-3">
                    <Check
                      className="mt-1 size-4 shrink-0 text-brand"
                      strokeWidth={2.5}
                      aria-hidden
                    />
                    <span className="text-pretty">
                      <Inline text={item} />
                    </span>
                  </li>
                ))}
              </ul>
            );
          case "quote":
            return (
              <blockquote
                key={i}
                className="border-l-2 border-brand/50 pl-5 text-pretty text-h3 font-medium italic text-ink"
              >
                “{block.text}”
                {block.cite && (
                  <cite className="mt-2 block text-body-sm font-normal not-italic text-ink-muted">
                    — {block.cite}
                  </cite>
                )}
              </blockquote>
            );
          default:
            return (
              <p key={i} className="text-pretty">
                <Inline text={block.text} />
              </p>
            );
        }
      })}
    </div>
  );
}
