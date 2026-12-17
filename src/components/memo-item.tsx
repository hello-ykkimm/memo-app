import Link from "next/link";
import { categoryColor, type Category } from "@/data/memos";
import { labelStyle } from "./badge";
import { IconNote } from "./icons";

type MemoItemProps = {
  id: string;
  title: string;
  preview: string;
  date: string;
  category: Category;
};

// 메모 목록의 한 줄. 미리보기는 1줄까지 보이고 넘치면 말줄임. 누르면 메모 상세로 이동한다.
// 아이콘 칸 색은 분류를 따른다. (업무 파랑, 개인 파랑, 아이디어 주황)
export function MemoItem({ id, title, preview, date, category }: MemoItemProps) {
  return (
    <Link
      href={`/memos/${id}`}
      className="flex h-18 w-full items-center gap-space-16 px-space-20 py-space-12 text-left"
    >
      <span
        className={`flex size-11 shrink-0 items-center justify-center rounded-sm ${labelStyle[categoryColor[category]]}`}
      >
        <IconNote className="size-5.5" />
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-space-4">
        <span className="text-title-md text-text-primary">{title}</span>
        <span className="truncate text-body-sm text-text-secondary">{preview}</span>
      </span>
      <span className="shrink-0 text-caption-sm whitespace-nowrap text-text-muted">
        {date}
      </span>
    </Link>
  );
}
