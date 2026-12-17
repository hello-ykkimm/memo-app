"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { Block, Category, Memo, MemoLabel } from "@/data/memos";
import { blocksPreview } from "@/lib/editor-blocks";
import { clearDraft, loadDraft, saveMemo, storeDraft, useIsClient, type Draft } from "@/lib/memo-store";
import { LinkIcon } from "./button-icon";
import { ButtonPrimary } from "./button-primary";
import { Chip } from "./chip";
import { IconChevronLeft } from "./icons";
import { InputField } from "./input-field";
import { LabelDot } from "./label-dot";
import { RichEditor } from "./rich-editor";

const categories: Category[] = ["업무", "개인", "아이디어"];
const labels: MemoLabel[] = ["blue", "green", "orange", "pink"];

// 서버와 첫 화면이 같도록, 브라우저가 준비된 뒤에 작성 화면을 연다.
// memo를 주면 그 메모를 고치는 화면이 된다.
export function WriteScreen({ memo }: { memo?: Memo }) {
  const ready = useIsClient();
  return ready ? <WriteForm memo={memo} /> : null;
}

function WriteForm({ memo: editing }: { memo?: Memo }) {
  const router = useRouter();
  const backHref = editing ? `/memos/${editing.id}` : "/";
  // 고칠 때는 그 메모에서 시작하고, 새로 쓸 때만 임시 저장한 글을 이어 쓴다.
  const [draft] = useState<Draft | null>(() =>
    editing
      ? { title: editing.title, category: editing.category, label: editing.label, blocks: editing.body }
      : loadDraft(),
  );
  const [title, setTitle] = useState(draft?.title ?? "");
  const [category, setCategory] = useState<Category>(draft?.category ?? "개인");
  const [label, setLabel] = useState<MemoLabel>(draft?.label ?? "green");
  const [blocks, setBlocks] = useState<Block[]>(draft?.blocks ?? []);
  const [autoSaved, setAutoSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);
  const touched = useRef(false);

  // 쓰는 도중에는 잠깐 쉬었다가 임시로 저장해 둔다. (자동 저장됨)
  useEffect(() => {
    if (!touched.current || editing) return;
    const timer = setTimeout(() => {
      if (title.trim() === "" && blocks.length === 0) {
        clearDraft();
        setAutoSaved(false);
      } else {
        storeDraft({ title, category, label, blocks });
        setAutoSaved(true);
      }
    }, 600);
    return () => clearTimeout(timer);
  }, [title, category, label, blocks, editing]);

  const change = <T,>(set: (v: T) => void) => (v: T) => {
    touched.current = true;
    set(v);
  };

  const canSave = title.trim() !== "";

  const save = async () => {
    if (!canSave || saving) return;
    setSaving(true);
    setFailed(false);
    try {
      await saveMemo({
        id: editing?.id,
        title: title.trim(),
        preview: blocksPreview(blocks) || title.trim(),
        label,
        category,
        body: blocks,
      });
    } catch (e) {
      console.error("메모를 저장하지 못했어요", e);
      setFailed(true);
      setSaving(false);
      return;
    }
    if (editing) {
      router.push(backHref);
      return;
    }
    clearDraft();
    router.push("/");
  };

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-space-16 pt-space-48">
      <div className="flex flex-1 flex-col gap-space-16">
        <nav className="flex items-center justify-between">
          <LinkIcon href={backHref} label="뒤로가기">
            <IconChevronLeft className="size-6" />
          </LinkIcon>
          <span className="text-caption-sm text-text-muted" aria-live="polite">
            {autoSaved ? "자동 저장됨" : ""}
          </span>
        </nav>

        <div className="flex flex-col gap-space-12">
          <InputField
            label="제목"
            placeholder="제목을 입력하세요"
            value={title}
            onChange={(e) => change(setTitle)(e.target.value)}
          />

          <div className="flex flex-col gap-space-12 px-space-8 py-space-4">
            <div className="flex items-center gap-space-8">
              <span className="text-caption-sm whitespace-nowrap text-text-muted">분류</span>
              {categories.map((c) => (
                <Chip key={c} selected={category === c} onClick={() => change(setCategory)(c)}>
                  {c}
                </Chip>
              ))}
            </div>
            <div className="flex items-center gap-space-8">
              <span className="text-caption-sm whitespace-nowrap text-text-muted">색</span>
              {labels.map((l) => (
                <LabelDot key={l} label={l} selected={label === l} onClick={() => change(setLabel)(l)} />
              ))}
            </div>
          </div>

          <RichEditor initialBlocks={draft?.blocks ?? []} onChange={change(setBlocks)} />
        </div>
      </div>

      <div className="sticky bottom-0 bg-surface-page pb-space-34 pt-space-16">
        {failed && (
          <p className="pb-space-8 text-center text-caption-sm text-text-muted" role="alert">
            저장하지 못했어요. 잠시 후 다시 시도해 주세요.
          </p>
        )}
        <ButtonPrimary disabled={!canSave || saving} onClick={save}>
          저장하기
        </ButtonPrimary>
      </div>
    </div>
  );
}
