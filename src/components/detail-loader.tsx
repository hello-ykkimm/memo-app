"use client";

import Link from "next/link";
import { useMemoById } from "@/lib/memo-store";
import { DetailScreen } from "./detail-screen";

// DB에서 불러온 메모 중 id에 맞는 메모를 찾아 보여 준다.
export function DetailLoader({ id }: { id: string }) {
  const { memo, ready } = useMemoById(id);
  if (memo) return <DetailScreen memo={memo} />;
  if (!ready) return null;
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col items-center justify-center gap-space-16 px-space-16">
      <p className="text-body-md text-text-secondary">메모를 찾을 수 없어요.</p>
      <Link href="/" className="text-label-md text-primary">
        홈으로 가기
      </Link>
    </div>
  );
}
