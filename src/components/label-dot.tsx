import type { MemoLabel } from "@/data/memos";

const dotColor: Record<MemoLabel, string> = {
  blue: "bg-label-blue",
  green: "bg-label-green",
  orange: "bg-label-orange",
  pink: "bg-label-pink",
};

const names: Record<MemoLabel, string> = {
  blue: "파랑",
  green: "초록",
  orange: "주황",
  pink: "분홍",
};

type LabelDotProps = {
  label: MemoLabel;
  selected?: boolean;
  onClick?: () => void;
};

// 색 라벨 고르기. 고른 색은 바깥에 파란 테두리(2px)가 생긴다.
export function LabelDot({ label, selected = false, onClick }: LabelDotProps) {
  return (
    <button
      type="button"
      aria-label={`${names[label]} 라벨`}
      aria-pressed={selected}
      onClick={onClick}
      className={`flex size-8 items-center justify-center rounded-full border-2 ${
        selected ? "border-primary" : "border-transparent"
      }`}
    >
      <span className={`size-5.5 rounded-full ${dotColor[label]}`} />
    </button>
  );
}
