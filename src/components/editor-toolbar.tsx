// 본문 서식 막대. 굵게(B), 제목, 소제목, 목록.

export type Format = "bold" | "heading" | "subheading" | "list";

const buttons: { format: Format; label: string }[] = [
  { format: "bold", label: "B" },
  { format: "heading", label: "제목" },
  { format: "subheading", label: "소제목" },
  { format: "list", label: "목록" },
];

type EditorToolbarProps = {
  active: Set<Format>;
  onFormat: (format: Format) => void;
};

export function EditorToolbar({ active, onFormat }: EditorToolbarProps) {
  return (
    <div className="flex h-13 items-center gap-space-4 px-space-12">
      {buttons.map(({ format, label }) => (
        <button
          key={format}
          type="button"
          aria-pressed={active.has(format)}
          // 글자 선택이 풀리지 않게 포커스를 옮기지 않는다.
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => onFormat(format)}
          className={`flex h-9 items-center justify-center rounded-sm px-space-12 text-label-md whitespace-nowrap ${
            active.has(format)
              ? "bg-label-pink-soft text-primary"
              : "text-text-secondary"
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
