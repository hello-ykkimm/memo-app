import type { ButtonHTMLAttributes } from "react";
import Link from "next/link";

const base = "flex size-10 items-center justify-center rounded-sm disabled:opacity-40";

// 아이콘 버튼. 40×40 누르는 영역 가운데에 아이콘을 둔다. 색을 안 주면 기본 글자색을 쓴다.
export function ButtonIcon({ className, ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type="button" className={`${base} ${className ?? "text-text-primary"}`} {...props} />;
}

export function LinkIcon({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <Link href={href} aria-label={label} className={`${base} text-text-primary`}>
      {children}
    </Link>
  );
}
