"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Memo } from "@/data/memos";
import { formatCreatedAt, formatUpdatedAt } from "@/lib/editor-blocks";
import { deleteMemo, setPinned } from "@/lib/memo-store";
import { Badge } from "./badge";
import { ButtonIcon, LinkIcon } from "./button-icon";
import { ButtonPrimary } from "./button-primary";
import { IconChevronLeft, IconMore, IconPinLarge, IconShare } from "./icons";
import { MemoBody } from "./memo-body";

const menuItem = "rounded-sm px-space-12 py-space-8 text-left text-label-md disabled:opacity-40";

export function DetailScreen({ memo }: { memo: Memo }) {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  // 고정을 켜고 끈다. 바뀐 값은 Supabase에 바로 저장된다.
  const togglePin = async () => {
    if (busy) return;
    setBusy(true);
    setFailed(false);
    try {
      await setPinned(memo.id, !memo.pinned);
    } catch (e) {
      console.error("고정을 바꾸지 못했어요", e);
      setFailed(true);
    }
    setBusy(false);
  };

  // Supabase에서 메모를 지우고 홈으로 돌아간다.
  const remove = async () => {
    if (busy) return;
    setBusy(true);
    setFailed(false);
    try {
      await deleteMemo(memo.id);
    } catch (e) {
      console.error("메모를 지우지 못했어요", e);
      setFailed(true);
      setBusy(false);
      return;
    }
    router.push("/");
  };

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-space-16 pt-space-48">
      <div className="flex flex-1 flex-col gap-space-16">
        <nav className="flex items-center justify-between">
          <LinkIcon href="/" label="뒤로가기">
            <IconChevronLeft className="size-6" />
          </LinkIcon>
          <div className="flex">
            <ButtonIcon
              aria-label={memo.pinned ? "고정 해제" : "고정"}
              aria-pressed={memo.pinned}
              disabled={busy}
              onClick={togglePin}
              className={memo.pinned ? "text-primary" : undefined}
            >
              <IconPinLarge className={`size-6 ${memo.pinned ? "fill-current" : ""}`} />
            </ButtonIcon>
            <ButtonIcon aria-label="공유">
              <IconShare className="size-6" />
            </ButtonIcon>
            <div className="relative">
              <ButtonIcon
                aria-label="더보기"
                aria-expanded={menuOpen}
                onClick={() => {
                  setMenuOpen((v) => !v);
                  setConfirming(false);
                }}
              >
                <IconMore className="size-6" />
              </ButtonIcon>
              {menuOpen && (
                <div className="absolute right-0 top-full z-10 flex w-48 flex-col gap-space-4 rounded-md border border-border-default bg-surface-card p-space-8">
                  {confirming ? (
                    <>
                      <p className="px-space-12 py-space-8 text-body-sm text-text-secondary">이 메모를 지울까요?</p>
                      <button type="button" disabled={busy} onClick={remove} className={`${menuItem} text-primary`}>
                        삭제하기
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirming(false)}
                        className={`${menuItem} text-text-secondary`}
                      >
                        취소
                      </button>
                    </>
                  ) : (
                    <button type="button" onClick={() => setConfirming(true)} className={`${menuItem} text-text-primary`}>
                      메모 삭제
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </nav>

        {failed && (
          <p className="text-center text-caption-sm text-text-muted" role="alert">
            저장하지 못했어요. 잠시 후 다시 시도해 주세요.
          </p>
        )}

        <article className="flex flex-col gap-space-12 rounded-xl bg-surface-card px-space-20 py-space-24">
          <div className="flex items-center gap-space-8">
            <Badge label={memo.category === "개인" ? "blue" : memo.label}>{memo.category}</Badge>
            <span className="text-caption-sm whitespace-nowrap text-text-muted">{formatCreatedAt(memo.createdAtMs)}</span>
          </div>
          <h1 className="text-heading-lg text-text-primary">{memo.title}</h1>
          <hr className="h-px border-0 bg-border-default" />
          <MemoBody blocks={memo.body} />
          <p className="text-caption-sm text-text-muted">{formatUpdatedAt(memo.updatedAtMs)}</p>
        </article>
      </div>

      <div className="sticky bottom-0 bg-surface-page pb-space-34 pt-space-16">
        <ButtonPrimary href={`/memos/${memo.id}/edit`}>수정하기</ButtonPrimary>
      </div>
    </div>
  );
}
