import type { Metadata, Viewport } from "next";
import "./globals.css";
import { data, periodRange } from "@/lib/analytics";

const periodDot = `${periodRange.start.replace(/-/g, ".")} – ${periodRange.end.replace(/-/g, ".").slice(5)}`;

export const metadata: Metadata = {
  title: `KPopPulse 대시보드 · ${periodDot}`,
  description: `KPopPulse(@KPopPulse_Daily) YouTube Shorts 채널의 28일 성과 대시보드 — 조회수, 시청 시간, 참여도, 시청자층, ${data.videos.length}개 Shorts 성과 분석.`,
  applicationName: "KPopPulse Dashboard",
  openGraph: {
    title: "KPopPulse 대시보드",
    description: `YouTube Shorts 채널 28일 성과 분석 (${periodRange.start} ~ ${periodRange.end})`,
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
