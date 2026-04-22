import type { Metadata } from "next";
import { Noto_Sans_KR, Noto_Serif_KR } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const bodyFont = Noto_Sans_KR({
  variable: "--font-body",
  weight: ["400", "500", "700"],
  subsets: ["latin"],
});

const displayFont = Noto_Serif_KR({
  variable: "--font-display",
  weight: ["400", "600", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "하지절단 의지훈련 가이드",
  description:
    "재활의학연구센터가 개발한 하지절단 의지훈련 가이드를 공개 가이드, 임상가 워크스페이스, 관리자 CMS 구조로 제공하는 플랫폼입니다.",
  metadataBase: new URL("https://example.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={`${bodyFont.variable} ${displayFont.variable} bg-canvas text-ink antialiased`}>
        <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(229,107,53,0.12),_transparent_28%),radial-gradient(circle_at_top_right,_rgba(0,80,68,0.2),_transparent_30%),linear-gradient(180deg,_#f6f2eb_0%,_#f2ede5_30%,_#fbfaf7_100%)]">
          <a href="#main-content" className="skip-link">
            본문으로 건너뛰기
          </a>
          <SiteHeader />
          <div id="main-content" tabIndex={-1}>
            {children}
          </div>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
