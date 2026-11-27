import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KPopPulse 대시보드 · 2026.10.30 – 11.26",
  description:
    "KPopPulse(@KPopPulse_Daily) YouTube Shorts 채널의 28일 성과 대시보드 — 조회수, 시청 시간, 참여도, 시청자층, 49개 Shorts 성과 분석.",
  applicationName: "KPopPulse Dashboard",
  openGraph: {
    title: "KPopPulse 대시보드",
    description: "YouTube Shorts 채널 28일 성과 분석 (2026-10-30 ~ 2026-11-26)",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#07080d",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
