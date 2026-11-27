import { Card, Sparkline } from "@/components/ui";
import { daily, data, fmtDec, fmtInt, fmtPct, ov, totals } from "@/lib/analytics";

type Kpi = {
  label: string;
  value: string;
  unit?: string;
  sub: string;
  note: string;
  accent: string;
  spark?: number[];
  bar?: { pct: number; color: string };
};

const likeRate = (ov.likes / ov.views) * 100;
const engagementRate = ((ov.likes + totals.comments) / ov.views) * 100;

const kpis: Kpi[] = [
  {
    label: "조회수",
    value: fmtInt(ov.views),
    unit: "회",
    sub: `48시간 +${fmtInt(data.overview.last_48h_views_at_collection)}`,
    note: "28일 누적 (Studio 표시값)",
    accent: "#ff3d81",
    spark: daily.map((d) => d.views),
  },
  {
    label: "시청 시간",
    value: fmtDec(ov.watch_hours, 1),
    unit: "시간",
    sub: `평균 시청 ${ov.avg_view_duration.replace("0:00:", "0:")}`,
    note: "총 시청 시간 / 영상당 평균",
    accent: "#8b5cf6",
  },
  {
    label: "구독자",
    value: fmtInt(data.channel.subscribers_total),
    unit: "명",
    sub: `28일 +${ov.subscribers_net_change}`,
    note: `Shorts 경유 +${ov.shorts_subscribers_change}`,
    accent: "#2dd4bf",
  },
  {
    label: "좋아요 / 댓글",
    value: `${fmtInt(ov.likes)} / ${fmtInt(totals.comments)}`,
    sub: `좋아요율 ${fmtPct(likeRate, 2)}`,
    note: `참여율 ${fmtPct(engagementRate, 2)} (좋아요+댓글)`,
    accent: "#38bdf8",
  },
  {
    label: "노출 클릭률 (CTR)",
    value: fmtPct(ov.ctr_pct, 1),
    sub: `노출 ${fmtInt(ov.thumbnail_impressions)}회`,
    note: "Shorts 피드 제외 썸네일 기준",
    accent: "#fbbf24",
    bar: { pct: ov.ctr_pct * 10, color: "#fbbf24" },
  },
  {
    label: "월간 시청자",
    value: data.channel.monthly_viewers_display,
    unit: "명",
    sub: `고유 도달 ${fmtInt(data.audience.unique_reach_28d)}`,
    note: "28일 고유 시청자 수",
    accent: "#a3e635",
  },
];

export default function KpiCards() {
  return (
    <div className="grid grid-cols-2 gap-2.5 md:grid-cols-3 xl:grid-cols-6">
      {kpis.map((k, i) => (
        <Card
          key={k.label}
          className="group flex flex-col justify-between p-3.5 transition-colors duration-300 hover:border-white/15 rise"
          // staggered entrance
        >
          <div style={{ animationDelay: `${i * 40}ms` }}>
            <div className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: k.accent, boxShadow: `0 0 8px ${k.accent}` }} />
              <span className="text-[10.5px] font-medium uppercase tracking-[0.1em] text-white/40">{k.label}</span>
            </div>
            <div className="mt-2 flex items-baseline gap-1">
              <span className="num text-[22px] font-bold leading-none tracking-tight text-white">{k.value}</span>
              {k.unit ? <span className="text-[11px] text-white/35">{k.unit}</span> : null}
            </div>
            <div className="num mt-1.5 text-[12px] font-medium" style={{ color: k.accent }}>
              {k.sub}
            </div>
          </div>

          <div className="mt-2">
            {k.spark ? (
              <Sparkline values={k.spark} color={k.accent} height={30} className="w-full opacity-80" />
            ) : k.bar ? (
              <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${Math.min(100, k.bar.pct)}%`,
                    background: `linear-gradient(90deg, ${k.bar.color}55, ${k.bar.color})`,
                  }}
                />
              </div>
            ) : null}
            <div className="mt-1.5 text-[10px] leading-snug text-white/25">{k.note}</div>
          </div>
        </Card>
      ))}
    </div>
  );
}
