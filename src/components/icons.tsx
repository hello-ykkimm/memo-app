import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

// 선 아이콘. 색은 글자색(currentColor)을 따른다. 크기는 className으로 정한다.
function Icon({ children, ...props }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {children}
    </svg>
  );
}

export function IconPlus(props: IconProps) {
  return (
    <Icon viewBox="0 0 20 20" strokeWidth={1.66667} {...props}>
      <path d="M10 4.16667V15.8333M4.16667 10H15.8333" />
    </Icon>
  );
}

export function IconNote(props: IconProps) {
  return (
    <Icon viewBox="0 0 22 22" strokeWidth={1.83333} {...props}>
      <path d="M6.41667 3.66667H12.8333L16.5 7.33333V18.3333H6.41667V3.66667Z" />
      <path d="M12.8333 3.66667V7.33333H16.5M9.16667 11H13.75M9.16667 14.6667H13.75" />
    </Icon>
  );
}

export function IconPin(props: IconProps) {
  return (
    <Icon viewBox="0 0 16 16" strokeWidth={1.33333} {...props}>
      <path d="M6 2.33333H10L9.4 5.8L11.3333 8H4.66667L6.6 5.8L6 2.33333Z" />
      <path d="M8 8V13.3333" />
    </Icon>
  );
}

export function IconChevronRight(props: IconProps) {
  return (
    <Icon viewBox="0 0 16 16" strokeWidth={1.33333} {...props}>
      <path d="M6 4L10 8L6 12" />
    </Icon>
  );
}

export function IconChevronLeft(props: IconProps) {
  return (
    <Icon viewBox="0 0 24 24" strokeWidth={2} {...props}>
      <path d="M15 18L9 12L15 6" />
    </Icon>
  );
}

export function IconPinLarge(props: IconProps) {
  return (
    <Icon viewBox="0 0 24 24" strokeWidth={2} {...props}>
      <path d="M9 3.5H15L14.1 8.7L17 12H7L9.9 8.7L9 3.5Z" />
      <path d="M12 12V20" />
    </Icon>
  );
}

export function IconShare(props: IconProps) {
  return (
    <Icon viewBox="0 0 24 24" strokeWidth={2} {...props}>
      <path d="M12 4V15M16 8L12 4L8 8M5 14V18C5 18.5304 5.21071 19.0391 5.58579 19.4142C5.96086 19.7893 6.46957 20 7 20H17C17.5304 20 18.0391 19.7893 18.4142 19.4142C18.7893 19.0391 19 18.5304 19 18V14" />
    </Icon>
  );
}

// 점 세 개 아이콘은 면으로 그린다.
export function IconMore(props: IconProps) {
  return (
    <Icon viewBox="0 0 24 24" {...props} className={`fill-current stroke-0 ${props.className ?? ""}`}>
      <circle cx="5.5" cy="12" r="1.6" />
      <circle cx="12" cy="12" r="1.6" />
      <circle cx="18.5" cy="12" r="1.6" />
    </Icon>
  );
}

export function IconSun(props: IconProps) {
  return (
    <Icon viewBox="0 0 24 24" strokeWidth={2} {...props}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 3V5M12 19V21M3 12H5M19 12H21M5.6 5.6L7 7M17 17L18.4 18.4M5.6 18.4L7 17M17 7L18.4 5.6" />
    </Icon>
  );
}

export function IconMoon(props: IconProps) {
  return (
    <Icon viewBox="0 0 24 24" strokeWidth={2} {...props}>
      <path d="M20 14.5A8 8 0 0 1 9.5 4A8 8 0 1 0 20 14.5Z" />
    </Icon>
  );
}
