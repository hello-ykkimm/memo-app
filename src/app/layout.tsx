import type { Metadata, Viewport } from "next";
import { Noto_Sans_KR } from "next/font/google";
import { themeInitScript } from "@/lib/theme-script";
import "./globals.css";

const notoSansKr = Noto_Sans_KR({
  variable: "--font-noto-sans-kr",
  weight: ["400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ymemo",
  applicationName: "Ymemo",
  description: "간단한 메모 앱",
  icons: {
    icon: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: { url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
  },
  // iPhone에서 홈 화면에 추가하면 주소창 없이 열리고, 앱 이름은 Ymemo로 보인다.
  appleWebApp: { capable: true, title: "Ymemo", statusBarStyle: "default" },
};

// 주소창·상태바 색은 디자인 토큰 surface/page를 휴대폰 설정에 맞춰 쓴다.
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f2f4f6" },
    { media: "(prefers-color-scheme: dark)", color: "#101014" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={`${notoSansKr.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
