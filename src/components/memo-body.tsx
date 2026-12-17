import type { Block, Inline } from "@/data/memos";

function InlineText({ segments }: { segments: Inline[] }) {
  return segments.map((seg, k) =>
    seg.bold ? (
      <strong key={k} className="text-body-md-bold text-text-primary">
        {seg.text}
      </strong>
    ) : (
      <span key={k}>{seg.text}</span>
    ),
  );
}

// 메모 본문. 블록 종류마다 정해진 텍스트 스타일을 쓴다.
export function MemoBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="flex flex-col gap-space-12">
      {blocks.map((b, i) => {
        switch (b.kind) {
          case "heading":
            return (
              <h2 key={i} className="text-title-lg text-text-primary">
                {b.text}
              </h2>
            );
          case "subheading":
            return (
              <h3 key={i} className="text-title-md text-text-primary">
                {b.text}
              </h3>
            );
          case "paragraph":
            return (
              <p key={i} className="text-body-md text-text-secondary">
                {b.lines.map((line, j) => (
                  <span key={j} className="block">
                    <InlineText segments={line} />
                  </span>
                ))}
              </p>
            );
          case "list":
            return (
              <ul key={i} className="flex flex-col gap-space-4">
                {b.items.map((item, j) => (
                  <li key={j} className="flex gap-space-8 text-body-md text-text-secondary">
                    <span aria-hidden="true">•</span>
                    <span className="min-w-0 flex-1">
                      <InlineText segments={item} />
                    </span>
                  </li>
                ))}
              </ul>
            );
        }
      })}
    </div>
  );
}
