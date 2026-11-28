import AudienceSection from "@/components/AudienceSection";
import DailyViews from "@/components/DailyViews";
import EngagementSection from "@/components/EngagementSection";
import Header from "@/components/Header";
import InsightsSection from "@/components/InsightsSection";
import KpiCards from "@/components/KpiCards";
import ShortsTable from "@/components/ShortsTable";
import TrafficSources from "@/components/TrafficSources";
import { SectionHeading } from "@/components/ui";
import { data, fmtInt, ov, periodRange } from "@/lib/analytics";

const nav = [
  { href: "#kpi", label: "핵심 지표" },
  { href: "#trend", label: "조회 추이" },
  { href: "#engagement", label: "참여·길이" },
  { href: "#audience", label: "시청자층" },
  { href: "#shorts", label: `Shorts ${data.videos.length}` },
  { href: "#actions", label: "개선 포인트" },
];

export default function Page() {
  return (
    <main className="min-h-screen pb-14">
      <Header />

      <nav className="sticky top-0 z-30 mt-6 border-y border-white/[0.06] bg-ink-950/80 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-7xl items-center gap-1 overflow-x-auto px-4 py-2 thin-scroll sm:px-6 lg:px-8">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="whitespace-nowrap rounded-lg px-2.5 py-1 text-[12px] text-white/45 transition-colors hover:bg-white/[0.05] hover:text-white/85"
            >
              {n.label}
            </a>
          ))}
          <span className="ml-auto hidden shrink-0 items-center gap-1.5 whitespace-nowrap text-[11px] text-white/30 sm:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            {data.meta.reporting_period_ui}
          </span>
        </div>
      </nav>

      <div className="mx-auto w-full max-w-7xl space-y-10 px-4 pt-8 sm:px-6 lg:px-8">
        <section id="kpi" className="scroll-mt-16">
          <SectionHeading
            index="01"
            title="핵심 지표"
            desc={`지난 28일(${periodRange.start} ~ ${periodRange.end}) 채널 전체 성과 — 조회수·시청 시간·구독자·참여·노출`}
            right={
              <div className="flex items-center gap-2 text-[11px] text-white/35">
                <span className="num font-semibold text-white/70">{fmtInt(ov.views)}회</span> 조회
                <span className="text-white/15">/</span>
                <span className="num font-semibold text-white/70">{data.channel.subscribers_total}명</span> 구독자
              </div>
            }
          />
          <KpiCards />
        </section>

        <section id="trend" className="scroll-mt-16">
          <SectionHeading
            index="02"
            title="조회수 추이"
            desc="일별 조회수 흐름과 최근 7일의 반등 — 업로드 타이밍과 조회 스파이크를 함께 봅니다"
          />
          <DailyViews />
        </section>

        <section id="engagement" className="scroll-mt-16">
          <SectionHeading
            index="03"
            title="시청자 참여 · 영상 길이 · 트래픽"
            desc="계속 시청 비율, 길이 그룹별 성과, 그리고 시청자가 들어오는 경로"
          />
          <div className="space-y-4">
            <EngagementSection />
            <TrafficSources />
          </div>
        </section>

        <section id="audience" className="scroll-mt-16">
          <SectionHeading
            index="04"
            title="시청자층 분석"
            desc="국가·성별·연령·기기 — 누가 보고 있는지가 다음 영상의 언어와 소재를 정합니다"
            right={
              <div className="flex items-center gap-2 text-[11px] text-white/35">
                고유 시청자 <span className="num font-semibold text-white/70">{fmtInt(data.audience.unique_reach_28d)}명</span>
              </div>
            }
          />
          <AudienceSection />
        </section>

        <section id="shorts" className="scroll-mt-16">
          <SectionHeading
            index="05"
            title="전체 Shorts 성과"
            desc={`${data.videos.length}편 전부 — 검색·정렬·필터로 상위 성과와 저조/이상치를 구분해 봅니다`}
          />
          <ShortsTable />
        </section>

        <section id="actions" className="scroll-mt-16">
          <SectionHeading
            index="06"
            title="개선 포인트 · 채널 알림"
            desc="지표에서 바로 뽑아낸 액션 아이템과 저작권·비공개·조회 0건 같은 특이사항"
          />
          <InsightsSection />
        </section>

        <footer className="border-t border-white/[0.06] pt-6 text-[11px] leading-relaxed text-white/30">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <div className="font-medium text-white/50">
                {data.channel.name} · {data.channel.handle} · {data.channel.channel_id}
              </div>
              <div className="mt-1">
                데이터: {data.meta.source} / 수집 {data.meta.collected_at_kst.replace("T", " ").slice(0, 16)} KST
              </div>
              <div>
                갱신 방법: <code className="rounded bg-white/[0.06] px-1 py-0.5 text-white/50">src/data/analytics.json</code>{" "}
                교체 후 push → Vercel 자동 재배포
              </div>
            </div>
            <div className="num text-right text-white/25">
              <div>조회 {fmtInt(ov.views)}회 · 시청 {ov.watch_hours.toFixed(1)}h</div>
              <div>영상 {data.videos.length}편 · 좋아요 {fmtInt(ov.likes)}</div>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}
