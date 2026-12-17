import type { MetadataRoute } from "next";

// 홈 화면에 추가하면 주소창 없이 앱처럼 열리게 한다.
// 색은 디자인 토큰 surface/page의 라이트 값이다. (manifest는 라이트·다크를 나눠 쓸 수 없다)
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ymemo",
    short_name: "Ymemo",
    description: "간단한 메모 앱",
    lang: "ko",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#f2f4f6",
    theme_color: "#f2f4f6",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
