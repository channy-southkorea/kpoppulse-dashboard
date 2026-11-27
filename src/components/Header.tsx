import { Card, Pill } from "@/components/ui";
import { GOALS, data, fmtInt, goalProgress, ov } from "@/lib/analytics";

function GoalBar({
  label,
  current,
  goal,
  pct,
  unit,
  color,
}: {
  label: string;
  current: number;
  goal: number;
  pct: number;
  unit: string;
  color: string;
}) {
  const width = Math.max(pct, 1.4);
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between gap-2">
        <span className="text-[12.5px] font-medium text-white/65">{label}</span>
        <span className="num text-[13px] font-semibold text-white/90">
          {fmtInt(current)}
          <span className="mx-1 text-white/25">/</span>
          {fmtInt(goal)}
          {unit}
          <span className="ml-2 rounded-md px-1.5 py-0.5 text-[11px]" style={{ color, background: `${color}1a` }}>
            {pct.toFixed(pct < 1 ? 1 : 0)}%
          </span>
        </span>
      </div>
      <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
        <div
          className="h-full rounded-full"
          style={{
            width: `${width}%`,
            background: `linear-gradient(90deg, ${color}66, ${color})`,
            boxShadow: `0 0 14px ${color}66`,
          }}
        />
        <div className="absolute inset-y-0 left-1/2 w-px bg-white/10" />
      </div>
      <div className="mt-1.5 flex justify-between text-[10.5px] text-white/30">
        <span>남은 목표 {fmtInt(Math.max(goal - current, 0))}{unit}</span>
        <span>{(pct / 100).toFixed(4).slice(0, 6)}× 달성</span>
      </div>
    </div>
  );
}

export default function Header() {
  const { channel, meta, overview } = data;
  return (
    <header className="relative">
      <div className="mx-auto w-full max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        {/* top strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3.5 py-2 text-[11.5px] text-white/45">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-red-500/15 px-2 py-0.5 font-medium text-red-300">
              <span className="h-1.5 w-1.5 rounded-full bg-red-400" /> YouTube Studio
            </span>
            <span className="num text-white/60">{meta.reporting_period_ui}</span>
            <span className="text-white/20">·</span>
            <span>지난 28일</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="num">수집 {meta.collected_at_kst.replace("T", " ").slice(0, 16)} KST</span>
            <span className="text-white/20">·</span>
            <span className="truncate">{meta.signed_in_account}</span>
          </div>
        </div>

        {/* hero */}
        <div className="mt-6 grid gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-stretch">
          <div className="flex flex-col justify-between gap-5">
            <div>
              <div className="flex items-center gap-3.5">
                <div className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-pulse-pink via-rose-500 to-pulse-violet shadow-glow">
                  <span className="text-lg font-black tracking-tighter text-white">KP</span>
                  <span className="absolute -bottom-6 -right-4 h-12 w-12 rounded-full bg-white/25 blur-xl" />
                </div>
                <div className="min-w-0">
                  <h1 className="flex flex-wrap items-center gap-x-2 text-2xl font-bold tracking-tight text-white sm:text-[26px]">
                    {channel.name}
                    <span className="rounded-md border border-white/10 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[11px] font-medium text-white/50">
                      {channel.handle}
                    </span>
                  </h1>
                  <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-white/40">
                    <span className="font-mono">{channel.channel_id}</span>
                    <span className="text-white/15">|</span>
                    <span>{channel.content_type}</span>
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-1.5">
                <Pill tone="brand">Shorts {data.videos.length}개</Pill>
                <Pill tone="good">구독자 {fmtInt(channel.subscribers_total)}명 (+{channel.subscribers_change_28d})</Pill>
                <Pill tone="violet">월간 시청자 {channel.monthly_viewers_display}</Pill>
                <Pill tone="muted">채널 개설 2026-10-30</Pill>
              </div>

              <p className="mt-5 max-w-xl text-[13.5px] leading-relaxed text-white/50">
                지난 28일 동안 <span className="num font-semibold text-white/85">{fmtInt(ov.views)}회</span> 조회,{" "}
                <span className="num font-semibold text-white/85">{ov.watch_hours.toFixed(1)}시간</span> 시청, 구독자{" "}
                <span className="num font-semibold text-emerald-300">+{ov.subscribers_net_change}</span>. 최근 48시간에만{" "}
                <span className="num font-semibold text-white/85">{fmtInt(overview.last_48h_views_at_collection)}회</span>가
                추가로 재생됐습니다.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {[
                { k: "28일 조회수", v: fmtInt(ov.views), s: "Studio 표시값" },
                { k: "48시간 조회수", v: fmtInt(overview.last_48h_views_at_collection), s: "수집 시점" },
                { k: "평균 시청", v: ov.avg_view_duration.replace("0:00:", "0:"), s: "영상당" },
                { k: "최근 구독", v: `+${data.dashboard.recent_subscribers}`, s: "최근 48시간" },
              ].map((x) => (
                <div key={x.k} className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2.5">
                  <div className="text-[10.5px] uppercase tracking-wide text-white/35">{x.k}</div>
                  <div className="num mt-0.5 text-[15px] font-semibold text-white/90">{x.v}</div>
                  <div className="text-[10px] text-white/25">{x.s}</div>
                </div>
              ))}
            </div>
          </div>

          {/* goal tracker */}
          <Card className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-pulse-rose">
                  {GOALS.periodLabel} 목표 트래커
                </div>
                <h2 className="mt-1 text-[15px] font-semibold text-white">조회수 1,000만 · 구독자 500명</h2>
              </div>
              <div className="num rounded-lg border border-white/10 bg-white/[0.04] px-2 py-1 text-[11px] text-white/55">
                28일 경과
              </div>
            </div>

            <div className="mt-5 space-y-5">
              <GoalBar
                label="누적 조회수"
                current={ov.views}
                goal={GOALS.views}
                pct={goalProgress.views}
                unit="회"
                color="#ff3d81"
              />
              <GoalBar
                label="구독자"
                current={channel.subscribers_total}
                goal={GOALS.subscribers}
                pct={goalProgress.subscribers}
                unit="명"
                color="#8b5cf6"
              />
            </div>

            <div className="mt-5 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
              <div className="flex items-center gap-1.5 text-[11px] font-medium text-white/55">
                <span className="text-pulse-amber">◆</span> 이번 달 새 업적
              </div>
              {channel.achievements.map((a) => (
                <div key={a.title} className="mt-1 flex items-baseline justify-between gap-2">
                  <span className="text-[12.5px] text-white/80">{a.title}</span>
                  <span className="text-[10.5px] text-white/30">{a.achieved_on}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </header>
  );
}
