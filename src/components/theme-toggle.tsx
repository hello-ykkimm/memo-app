"use client";

import { toggleTheme, useTheme } from "@/lib/theme";
import { ButtonIcon } from "./button-icon";
import { IconMoon, IconSun } from "./icons";

// 라이트·다크를 바꾸는 버튼. 지금이 다크면 해 아이콘, 라이트면 달 아이콘을 보여 준다.
export function ThemeToggle() {
  const dark = useTheme() === "dark";
  return (
    <ButtonIcon aria-label={dark ? "라이트 모드로 바꾸기" : "다크 모드로 바꾸기"} onClick={toggleTheme}>
      {dark ? <IconSun className="size-6" /> : <IconMoon className="size-6" />}
    </ButtonIcon>
  );
}
