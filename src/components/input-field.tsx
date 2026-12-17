import type { InputHTMLAttributes } from "react";

type InputFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
};

// 제목 입력 칸. 회색 이름표(제목)와 입력한 글자가 한 줄에 놓인다.
// 입력 중에는 파란 테두리, 비어 있으면 회색 안내 문구.
export function InputField({ label, ...props }: InputFieldProps) {
  return (
    <label className="flex items-center gap-space-12 rounded-lg border-2 border-transparent bg-surface-card px-space-20 py-space-16 focus-within:border-primary">
      <span className="shrink-0 text-caption-sm whitespace-nowrap text-text-muted">{label}</span>
      <input
        type="text"
        className="min-w-0 flex-1 bg-transparent text-title-md text-text-primary outline-none placeholder:text-text-muted"
        {...props}
      />
    </label>
  );
}
