# 디자인 토큰

## 색 (Colors)

| 변수 | Light | Dark |
|---|---|---|
| color/primary | #e5397a | #ff6fa2 |
| surface/page | #f2f4f6 | #101014 |
| surface/card | #ffffff | #1c1c22 |
| text/primary | #191f28 | #f1f3f5 |
| text/secondary | #4e5968 | #b3bac2 |
| text/muted | #8b95a1 | #6e7783 |
| text/on-primary | #ffffff | #ffffff |
| border/default | #e5e8eb | #2a2a33 |
| label/blue | #3182f6 | #6aa6ff |
| label/blue-soft | #e8f3ff | #1d2a40 |
| label/green | #12a150 | #3ccb7f |
| label/green-soft | #e3f8ec | #17302a |
| label/orange | #f76808 | #ff9446 |
| label/orange-soft | #fff1e5 | #3a2817 |
| label/pink | #e5397a | #ff6fa2 |
| label/pink-soft | #ffeaf1 | #3b1d2a |

## 간격 (Spacing)

| 변수 | 값(px) |
|---|---|
| space/4 | 4 |
| space/8 | 8 |
| space/12 | 12 |
| space/16 | 16 |
| space/20 | 20 |
| space/24 | 24 |
| space/34 | 34 |
| space/48 | 48 |
| space/64 | 64 |

## 모서리 (Radius)

| 변수 | 값(px) |
|---|---|
| radius/sm | 12 |
| radius/md | 16 |
| radius/lg | 20 |
| radius/xl | 24 |
| radius/full | 999 |

## 텍스트 스타일

폰트: Noto Sans KR

| 스타일 | Weight | Size | Line height | Letter spacing |
|---|---|---|---|---|
| heading/xl | Bold | 28 | 38 | -0.8 |
| heading/lg | Bold | 26 | 36 | -0.8 |
| title/lg | Bold | 20 | 28 | -0.4 |
| title/md | Bold | 17 | 24 | -0.3 |
| label/md | Bold | 15 | 22 | -0.2 |
| body/md | Regular | 16 | 28 | -0.2 |
| body/md-bold | Bold | 16 | 28 | 0 |
| body/sm | Regular | 14 | 20 | -0.1 |
| caption/md | Medium | 15 | 22 | -0.2 |
| caption/sm | Medium | 13 | 18 | 0 |
| button/md | Bold | 17 | 24 | -0.2 |

## 디자인 규칙
- 위 디자인 토큰에 없는 색·간격·모서리 값은 쓰지 않는다. 새 값이 필요하면 먼저 물어본다.
- 같은 모양의 UI는 기존 컴포넌트를 재사용한다.
- 한글은 Noto Sans KR로 쓰고, 단어 중간에서 줄을 바꾸지 않는다.
- 코드에서는 디자인 토큰 이름만 쓰고, 아이콘 색은 글자색을 따른다.


# 프로젝트 가이드

@AGENTS.md

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
