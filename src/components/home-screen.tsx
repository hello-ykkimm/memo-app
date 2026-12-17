"use client";

import { useState } from "react";
import { ButtonPrimary } from "./button-primary";
import { CardHeader } from "./card-header";
import { Chip } from "./chip";
import { displayDate, type Category } from "@/data/memos";
import { useAllMemos } from "@/lib/memo-store";
import { MemoItem } from "./memo-item";
import { ThemeToggle } from "./theme-toggle";

const categories: Category[] = ["업무", "개인", "아이디어"];

export function HomeScreen() {
  const { memos } = useAllMemos();
  const [selected, setSelected] = useState<Category | "전체">("전체");

  const visible = memos.filter((m) => selected === "전체" || m.category === selected);
  const pinned = visible.filter((m) => m.pinned);
  const recent = visible.filter((m) => !m.pinned);

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-space-16 pt-space-64">
      <div className="flex flex-1 flex-col gap-space-16">
        <header className="flex flex-col gap-space-8 px-space-8">
          <div className="flex items-center justify-between">
            <p className="text-caption-md text-text-muted">10월 30일 금요일</p>
            <ThemeToggle />
          </div>
          <h1 className="text-heading-xl text-text-primary">
            오늘까지 메모를
            <br />
            <span className="text-primary">{memos.length}개</span> 남겼어요
          </h1>
        </header>

        <div className="flex gap-space-8 overflow-x-auto px-space-4">
          <Chip selected={selected === "전체"} onClick={() => setSelected("전체")}>
            전체
          </Chip>
          {categories.map((c) => (
            <Chip key={c} selected={selected === c} onClick={() => setSelected(c)}>
              {c}
            </Chip>
          ))}
        </div>

        {pinned.length > 0 && (
          <section className="overflow-hidden rounded-xl bg-surface-card py-space-8">
            <CardHeader title="고정한 메모" pin />
            {pinned.map((m) => (
              <MemoItem key={m.id} id={m.id} title={m.title} preview={m.preview} date={displayDate(m)} category={m.category} />
            ))}
          </section>
        )}

        {recent.length > 0 && (
          <section className="overflow-hidden rounded-xl bg-surface-card py-space-8">
            <CardHeader title="최근 메모" action />
            {recent.map((m) => (
              <MemoItem key={m.id} id={m.id} title={m.title} preview={m.preview} date={displayDate(m)} category={m.category} />
            ))}
          </section>
        )}
      </div>

      <div className="sticky bottom-0 bg-surface-page pb-space-34 pt-space-16">
        <ButtonPrimary icon href="/write">새 메모 쓰기</ButtonPrimary>
      </div>
    </div>
  );
}
