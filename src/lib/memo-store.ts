"use client";

import { useSyncExternalStore } from "react";
import type { Block, Category, Memo, MemoLabel } from "@/data/memos";
import { supabase } from "./supabase";

const LEGACY_KEY = "memo:saved";
const DRAFT_KEY = "memo:draft";

// ── DB 행 ↔ Memo ─────────────────────────────

type MemoRow = {
  id: string;
  title: string;
  preview: string;
  category: Category;
  label: MemoLabel;
  pinned: boolean;
  body: Block[];
  created_at: string;
  updated_at: string;
};

function toMemo(r: MemoRow): Memo {
  return {
    id: r.id,
    title: r.title,
    preview: r.preview,
    category: r.category,
    label: r.label,
    pinned: r.pinned,
    body: r.body,
    createdAtMs: Date.parse(r.created_at),
    updatedAtMs: Date.parse(r.updated_at),
  };
}

// ── 메모 목록 (Supabase) ─────────────────────────────

type State = { memos: Memo[]; ready: boolean };

const INITIAL: State = { memos: [], ready: false };
let state: State = INITIAL;
let started = false;
const listeners = new Set<() => void>();

function setState(next: State) {
  state = next;
  listeners.forEach((l) => l());
}

async function refresh() {
  const { data, error } = await supabase
    .from("memos")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) {
    console.error("메모를 불러오지 못했어요", error);
    setState({ ...state, ready: true });
    return;
  }
  setState({ memos: (data as MemoRow[]).map(toMemo), ready: true });
}

// 예전 로컬 스토리지 메모의 모양. 직접 쓴 메모만 createdAtMs를 가진다.
type Legacy = Omit<Memo, "createdAtMs" | "updatedAtMs"> & { createdAtMs?: number };

// 예전에 브라우저에 저장해 둔 메모를 한 번만 DB로 옮기고 지운다. 실패하면 남겨 두고 다음에 다시 시도한다.
async function migrateLegacy() {
  const raw = localStorage.getItem(LEGACY_KEY);
  if (!raw) return;
  try {
    const data: unknown = JSON.parse(raw);
    const items = Array.isArray(data) ? (data as Legacy[]) : [];
    const fresh = items.filter((m): m is Legacy & { createdAtMs: number } => m.createdAtMs !== undefined);
    const edited = items.filter((m) => m.createdAtMs === undefined);

    if (fresh.length > 0) {
      const { error } = await supabase.from("memos").upsert(
        fresh.map((m) => ({
          id: m.id,
          title: m.title,
          preview: m.preview,
          category: m.category,
          label: m.label,
          pinned: m.pinned ?? false,
          body: m.body,
          created_at: new Date(m.createdAtMs).toISOString(),
        })),
      );
      if (error) throw error;
    }
    // 샘플을 고친 것은 DB의 같은 id 행에 덮어쓴다.
    for (const m of edited) {
      const { error } = await supabase
        .from("memos")
        .update({ title: m.title, preview: m.preview, category: m.category, label: m.label, body: m.body })
        .eq("id", m.id);
      if (error) throw error;
    }
    localStorage.removeItem(LEGACY_KEY);
  } catch (e) {
    console.error("이전 메모를 옮기지 못했어요", e);
  }
}

function start() {
  if (started) return;
  started = true;
  void migrateLegacy().then(refresh);
}

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  start();
  return () => {
    listeners.delete(onChange);
  };
}

export type MemoInput = {
  id?: string; // 있으면 그 메모를 고치고, 없으면 새로 만든다.
  title: string;
  preview: string;
  category: Category;
  label: MemoLabel;
  body: Block[];
};

// 고정 여부를 바꾸고 목록을 다시 불러온다. 실패하면 오류를 던진다.
export async function setPinned(id: string, pinned: boolean) {
  const { error } = await supabase.from("memos").update({ pinned }).eq("id", id);
  if (error) throw error;
  await refresh();
}

// 메모를 지우고 목록을 다시 불러온다. 실패하면 오류를 던진다.
export async function deleteMemo(id: string) {
  const { error } = await supabase.from("memos").delete().eq("id", id);
  if (error) throw error;
  await refresh();
}

// 저장이 끝나면 목록을 다시 불러온다. 실패하면 오류를 던진다.
export async function saveMemo({ id, ...fields }: MemoInput) {
  const { error } = id
    ? await supabase.from("memos").update(fields).eq("id", id)
    : await supabase.from("memos").insert(fields);
  if (error) throw error;
  await refresh();
}

// 브라우저에서만 true. 서버와 첫 화면이 같도록 맞출 때 쓴다.
export function useIsClient() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}

// 최신순 메모 목록. ready는 DB에서 한 번 불러온 뒤 true.
export function useAllMemos(): State {
  return useSyncExternalStore(subscribe, () => state, () => INITIAL);
}

export function useMemoById(id: string): { memo: Memo | undefined; ready: boolean } {
  const { memos, ready } = useAllMemos();
  return { memo: memos.find((m) => m.id === id), ready };
}

// ── 작성 중인 글 (자동 저장, 이 브라우저에만 둔다) ─────────────────────────────

export type Draft = {
  title: string;
  category: Category;
  label: MemoLabel;
  blocks: Block[];
};

export function loadDraft(): Draft | null {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    return raw ? (JSON.parse(raw) as Draft) : null;
  } catch {
    return null;
  }
}

export function storeDraft(draft: Draft) {
  localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
}

export function clearDraft() {
  localStorage.removeItem(DRAFT_KEY);
}
