import type { ButtonHTMLAttributes } from "react";

type ChipProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  selected?: boolean;
};

// 분류 칩. 누르면 그 분류의 메모만 보인다.
export function Chip({ selected = false, children, ...props }: ChipProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      className={`flex h-9 shrink-0 items-center rounded-full px-space-16 text-label-md whitespace-nowrap ${
        selected
          ? "bg-primary text-text-on-primary"
          : "bg-surface-card text-text-secondary"
      }`}
      {...props}
    >
      {children}
    </button>
  );
}
