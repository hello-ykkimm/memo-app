import type { MemoLabel } from "@/data/memos";

export const labelStyle: Record<MemoLabel, string> = {
  blue: "bg-label-blue-soft text-label-blue",
  green: "bg-label-green-soft text-label-green",
  orange: "bg-label-orange-soft text-label-orange",
  pink: "bg-label-pink-soft text-label-pink",
};

// 메모의 분류 배지. 색은 메모의 색 라벨을 따른다.
export function Badge({ label, children }: { label: MemoLabel; children: React.ReactNode }) {
  return (
    <span
      className={`flex h-6.5 items-center rounded-full px-space-8 text-caption-sm whitespace-nowrap ${labelStyle[label]}`}
    >
      {children}
    </span>
  );
}
