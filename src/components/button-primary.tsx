import type { ButtonHTMLAttributes } from "react";
import Link from "next/link";
import { IconPlus } from "./icons";

type ButtonPrimaryProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  icon?: boolean;
  href?: string; // 주면 화면을 옮기는 링크로 그린다
};

const style =
  "flex h-14 w-full items-center justify-center gap-space-8 rounded-md bg-primary px-space-24 text-button-md text-text-on-primary disabled:opacity-40";

// 화면의 주 버튼. 화면마다 하나만 두고 아래쪽에 가로로 꽉 차게 둔다.
export function ButtonPrimary({ icon = false, href, children, ...props }: ButtonPrimaryProps) {
  const content = (
    <>
      {icon && <IconPlus className="size-5" />}
      {children}
    </>
  );
  if (href) {
    return (
      <Link href={href} className={style}>
        {content}
      </Link>
    );
  }
  return (
    <button type="button" className={style} {...props}>
      {content}
    </button>
  );
}
