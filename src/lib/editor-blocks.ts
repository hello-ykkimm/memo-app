import { dayLabel, type Block, type Inline } from "@/data/memos";

const BLOCK_TAGS = new Set(["P", "DIV", "H1", "H2", "H3", "UL", "OL"]);

function escapeHtml(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// 한 블록 안의 글자를 줄 단위로 모은다. <br>이 줄바꿈, <b>·<strong>이 굵게.
function collectLines(nodes: Node[]): Inline[][] {
  const lines: Inline[][] = [[]];
  const walk = (node: Node, bold: boolean) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const text = node.textContent ?? "";
      if (text) lines[lines.length - 1].push({ text, ...(bold ? { bold: true } : {}) });
      return;
    }
    if (!(node instanceof HTMLElement)) return;
    if (node.tagName === "BR") {
      lines.push([]);
      return;
    }
    const nextBold = bold || node.tagName === "B" || node.tagName === "STRONG";
    node.childNodes.forEach((c) => walk(c, nextBold));
  };
  nodes.forEach((n) => walk(n, false));
  return lines
    .map(trimLine)
    .filter((line) => line.length > 0);
}

// 줄 양 끝의 공백을 지우고 빈 조각을 없앤다.
function trimLine(line: Inline[]): Inline[] {
  const out = line.map((s) => ({ ...s })).filter((s) => s.text !== "");
  if (out.length === 0) return out;
  out[0].text = out[0].text.replace(/^\s+/, "");
  out[out.length - 1].text = out[out.length - 1].text.replace(/\s+$/, "");
  return out.filter((s) => s.text !== "");
}

// 편집기의 DOM을 저장용 블록 목록으로 바꾼다.
export function parseEditor(root: HTMLElement): Block[] {
  const blocks: Block[] = [];
  let pending: Node[] = [];

  const flush = () => {
    if (pending.length === 0) return;
    const lines = collectLines(pending);
    if (lines.length > 0) blocks.push({ kind: "paragraph", lines });
    pending = [];
  };

  const walk = (parent: Node) => parent.childNodes.forEach((node) => {
    if (!(node instanceof HTMLElement) || !BLOCK_TAGS.has(node.tagName)) {
      pending.push(node);
      return;
    }
    flush();
    // 편집기가 문단 안에 목록이나 제목을 넣기도 한다. 그럴 때는 안쪽을 풀어서 읽는다.
    if ((node.tagName === "P" || node.tagName === "DIV") && node.querySelector("ul, ol, h1, h2, h3, p, div")) {
      walk(node);
      flush();
      return;
    }
    const text = (node.textContent ?? "").trim();
    switch (node.tagName) {
      case "H1":
      case "H2":
        if (text) blocks.push({ kind: "heading", text });
        break;
      case "H3":
        if (text) blocks.push({ kind: "subheading", text });
        break;
      case "UL":
      case "OL": {
        const items = Array.from(node.querySelectorAll("li"))
          .map((li) => collectLines([li]).flat())
          .filter((item) => item.length > 0);
        if (items.length > 0) blocks.push({ kind: "list", items });
        break;
      }
      default: {
        const lines = collectLines([node]);
        if (lines.length > 0) blocks.push({ kind: "paragraph", lines });
      }
    }
  });
  walk(root);
  flush();
  return blocks;
}

function inlineHtml(line: Inline[]) {
  return line
    .map((s) => (s.bold ? `<b>${escapeHtml(s.text)}</b>` : escapeHtml(s.text)))
    .join("");
}

// 저장해 둔 블록을 편집기에 다시 채울 HTML로 바꾼다. 글자는 모두 이스케이프한다.
export function blocksToHtml(blocks: Block[]): string {
  return blocks
    .map((b) => {
      switch (b.kind) {
        case "heading":
          return `<h2>${escapeHtml(b.text)}</h2>`;
        case "subheading":
          return `<h3>${escapeHtml(b.text)}</h3>`;
        case "paragraph":
          return `<p>${b.lines.map(inlineHtml).join("<br>")}</p>`;
        case "list":
          return `<ul>${b.items.map((i) => `<li>${inlineHtml(i)}</li>`).join("")}</ul>`;
      }
    })
    .join("");
}

const plainOf = (line: Inline[]) => line.map((s) => s.text).join("");

// 목록에 보이는 미리보기: 첫 문단이나 목록의 글, 없으면 첫 제목.
export function blocksPreview(blocks: Block[]): string {
  for (const b of blocks) {
    if (b.kind === "paragraph") return b.lines.map(plainOf).join(" ");
    if (b.kind === "list") return b.items.map(plainOf).join(", ");
  }
  const first = blocks[0];
  return first && (first.kind === "heading" || first.kind === "subheading") ? first.text : "";
}

function clock(d: Date) {
  const h = d.getHours();
  const period = h < 12 ? "오전" : "오후";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${period} ${h12}:${String(d.getMinutes()).padStart(2, "0")}`;
}

export function formatCreatedAt(ms: number) {
  const d = new Date(ms);
  return `${d.getMonth() + 1}월 ${d.getDate()}일 ${clock(d)}`;
}

export function formatUpdatedAt(ms: number) {
  return `${dayLabel(ms)} ${clock(new Date(ms))} 수정`;
}
