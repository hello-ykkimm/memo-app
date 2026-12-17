"use client";

import { useEffect, useRef, useState } from "react";
import type { Block } from "@/data/memos";
import { blocksToHtml, parseEditor } from "@/lib/editor-blocks";
import { EditorToolbar, type Format } from "./editor-toolbar";

type RichEditorProps = {
  initialBlocks: Block[];
  onChange: (blocks: Block[]) => void;
};

const blockOf: Record<string, Format> = { H1: "heading", H2: "heading", H3: "subheading", LI: "list" };

// 서식(굵게·제목·소제목·목록)을 쓸 수 있는 본문 편집기.
export function RichEditor({ initialBlocks, onChange }: RichEditorProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<Set<Format>>(new Set());
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.innerHTML = blocksToHtml(initialBlocks);
    document.execCommand("defaultParagraphSeparator", false, "p");
    // 처음 한 번만 채운다.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 커서가 있는 글자의 서식을 서식 막대에 보인다.
  useEffect(() => {
    const update = () => {
      const el = ref.current;
      const sel = window.getSelection();
      if (!el || !sel || !sel.anchorNode || !el.contains(sel.anchorNode)) return;
      const next = new Set<Format>();
      let node: Node | null = sel.anchorNode;
      while (node && node !== el) {
        const f = node instanceof HTMLElement ? blockOf[node.tagName] : undefined;
        if (f) next.add(f);
        node = node.parentNode;
      }
      if (!next.has("heading") && !next.has("subheading") && document.queryCommandState("bold")) {
        next.add("bold");
      }
      setActive(next);
    };
    document.addEventListener("selectionchange", update);
    return () => document.removeEventListener("selectionchange", update);
  }, []);

  const emit = () => {
    if (ref.current) onChange(parseEditor(ref.current));
  };

  const applyFormat = (format: Format) => {
    const el = ref.current;
    if (!el) return;
    el.focus();
    if (format === "bold") {
      document.execCommand("bold");
    } else if (format === "list") {
      document.execCommand("insertUnorderedList");
    } else {
      const tag = format === "heading" ? "h2" : "h3";
      // 이미 그 서식이면 보통 문단으로 되돌린다.
      document.execCommand("formatBlock", false, active.has(format) ? "p" : tag);
    }
    emit();
  };

  return (
    <div
      className={`overflow-hidden rounded-lg border-2 bg-surface-card ${
        focused ? "border-primary" : "border-transparent"
      }`}
    >
      <EditorToolbar active={active} onFormat={applyFormat} />
      <div className="h-px bg-border-default" />
      <div
        ref={ref}
        role="textbox"
        aria-multiline="true"
        aria-label="본문"
        contentEditable
        suppressContentEditableWarning
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onInput={emit}
        // 붙여 넣은 글은 서식 없이 글자만 넣는다.
        onPaste={(e) => {
          e.preventDefault();
          document.execCommand("insertText", false, e.clipboardData.getData("text/plain"));
        }}
        className="min-h-48 px-space-20 py-space-16 text-body-md text-text-secondary outline-none [&_b]:text-body-md-bold [&_b]:text-text-primary [&_h2]:text-title-lg [&_h2]:text-text-primary [&_h3]:text-title-md [&_h3]:text-text-primary [&_li+li]:mt-space-4 [&_ul]:list-disc [&_ul]:pl-space-16 [&>*+*]:mt-space-8"
      />
    </div>
  );
}
