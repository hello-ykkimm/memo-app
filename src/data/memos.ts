export type MemoLabel = "blue" | "green" | "orange" | "pink";
export type Category = "업무" | "개인" | "아이디어";

// 목록의 메모 아이콘 색은 분류가 정한다.
export const categoryColor: Record<Category, MemoLabel> = {
  업무: "blue",
  개인: "blue",
  아이디어: "orange",
};

export type Inline = { text: string; bold?: boolean };
export type Block =
  | { kind: "heading"; text: string } // title/lg
  | { kind: "subheading"; text: string } // title/md
  | { kind: "paragraph"; lines: Inline[][] }
  | { kind: "list"; items: Inline[][] };

export type Memo = {
  id: string;
  title: string;
  preview: string;
  createdAtMs: number;
  updatedAtMs: number;
  label: MemoLabel;
  category: Category;
  pinned?: boolean;
  body: Block[];
};

// 오늘 / 어제 / N월 N일 중 하나로 날짜를 보여 준다.
export function dayLabel(ms: number) {
  const day = (t: number) => {
    const d = new Date(t);
    return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  };
  const diff = Math.round((day(Date.now()) - day(ms)) / 86_400_000);
  if (diff <= 0) return "오늘";
  if (diff === 1) return "어제";
  const d = new Date(ms);
  return `${d.getMonth() + 1}월 ${d.getDate()}일`;
}

// 목록에 보이는 날짜
export function displayDate(m: Memo) {
  return dayLabel(m.createdAtMs);
}
