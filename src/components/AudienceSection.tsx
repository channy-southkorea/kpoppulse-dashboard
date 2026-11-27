import { Card, Pill, Ring } from "@/components/ui";
import {
  ageGroups,
  countries,
  data,
  devices,
  deviceMax,
  fmtDec,
  fmtDuration,
  fmtInt,
  fmtPct,
  gender,
  newVsReturning,
  otherCountries,
  otherCountriesShare,
  otherCountriesViews,
  ov,
  topCountries,
} from "@/lib/analytics";

const female = gender.find((g) => g.gender === "여성");
const male = gender.find((g) => g.gender === "남성");
const bestRetention = [...data.audience.age_28d].sort((a, b) => b.avg_view_percentage - a.avg_view_percentage)[0];

export default function AudienceSection() {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {/* countries */}
      <Card className="p-5 sm:p-6 lg:col-span-2">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-[15px] font-semibold text-white">국가별 시청 비중 — TOP 5</h3>
            <p className="mt-1 text-[12px] text-white/45">
              조회수 기준 · 전체 {fmtInt(ov.views)}회 대비 비중 (28일)
            </p>
          </div>
          <Pill tone="violet">{countries.length}개국 유입</Pill>
        </div>

        <div className="mt-5 space-y-3.5">
          {topCountries.map((c, i) => (
            <div key={c.country}>
              <div className="mb-1 flex items-baseline justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="num w-4 text-[10px] text-white/25">{i + 1}</span>
                  <span className="text-[13px]">{c.flag}</span>
                  <span className="truncate text-[13px] font-medium text-white/80">{c.name}</span>
                  <span className="font-mono text-[10px] text-white/25">{c.country}</span>
                </div>
                <div className="num shrink-0 text-[12.5px]">
                  <span className="font-semibold text-white/90">{fmtInt(c.views)}</span>
                  <span className="ml-2 font-semibold text-pulse-rose">{c.share.toFixed(1)}%</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/[0.06]">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${Math.max(1.5, (c.share / (topCountries[0]?.share || 1)) * 100)}%`,
                      background: `linear-gradient(90deg, rgba(255,61,129,${0.9 - i * 0.13}), rgba(139,92,246,${0.55 - i * 0.07}))`,
                    }}
                  />
                </div>
                <span className="num w-14 shrink-0 text-right text-[10.5px] text-white/35">
                  평균 {fmtDuration(c.avg_view_duration)}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2.5">
          <span className="text-[12px] text-white/50">
            그 외 {otherCountries.length}개국 ·{" "}
            <span className="num font-semibold text-white/80">{fmtInt(otherCountriesViews)}회</span> (
            {otherCountriesShare.toFixed(1)}%)
          </span>
          <details className="group">
            <summary className="cursor-pointer list-none text-[11.5px] text-pulse-rose/80 hover:text-pulse-rose">
              전체 국가 보기 <span className="inline-block transition-transform group-open:rotate-180">⌄</span>
            </summary>
            <div className="mt-2 grid max-h-44 grid-cols-2 gap-x-4 gap-y-1 overflow-y-auto pr-1 text-[11.5px] thin-scroll sm:grid-cols-3">
              {otherCountries.map((c) => (
                <div key={c.country} className="flex items-baseline justify-between gap-2 text-white/50">
                  <span className="truncate">
                    {c.flag} {c.name}
                  </span>
                  <span className="num shrink-0 text-white/35">
                    {fmtInt(c.views)} · {c.share.toFixed(1)}%
                  </span>
                </div>
              ))}
            </div>
          </details>
        </div>
      </Card>

      {/* gender + audience composition */}
      <Card className="flex flex-col p-5 sm:p-6">
        <h3 className="text-[15px] font-semibold text-white">성별 · 시청자 구성</h3>
        <p className="mt-1 text-[12px] text-white/45">조회수 기준 (28일)</p>

        <div className="mt-4 flex items-center justify-center">
          <Ring
            segments={[
              { value: female?.views_share_pct ?? 0, color: "#ff3d81" },
              { value: male?.views_share_pct ?? 0, color: "#8b5cf6" },
            ]}
            size={150}
            thickness={16}
          >
            <span className="num text-[26px] font-bold text-white">{(female?.views_share_pct ?? 0).toFixed(1)}%</span>
            <span className="text-[11px] text-white/45">
              {female?.gender ?? "여성"} · {male?.gender ?? "남성"} {(male?.views_share_pct ?? 0).toFixed(1)}%
            </span>
          </Ring>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2">
          {gender.map((g) => (
            <div key={g.gender} className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-2.5 py-2">
              <div className="text-[10.5px] text-white/40">{g.gender}</div>
              <div className="num mt-0.5 text-[15px] font-semibold text-white/90">{g.views_share_pct.toFixed(1)}%</div>
              <div className="num text-[10px] text-white/30">
                시청시간 {g.watch_hours_share_pct.toFixed(1)}% · 평균 {fmtDuration(g.avg_view_duration)}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-3 space-y-2 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
          <div className="flex items-center justify-between text-[11.5px]">
            <span className="text-white/45">신규 시청자</span>
            <span className="num font-semibold text-pulse-rose">
              {data.audience.viewer_behavior_28d["신규 시청자_pct"].toFixed(1)}%
            </span>
          </div>
          <div className="flex items-center justify-between text-[11.5px]">
            <span className="text-white/45">재방문 시청자 (일반+정기)</span>
            <span className="num font-semibold text-white/70">
              {(
                data.audience.viewer_behavior_28d["일반 시청자_pct"] +
                data.audience.viewer_behavior_28d["정기적으로 방문하는 시청자_pct"]
              ).toFixed(1)}
              %
            </span>
          </div>
          <div className="flex items-center justify-between text-[11.5px]">
            <span className="text-white/45">구독자 시청 시간</span>
            <span className="num font-semibold text-white/70">
              {data.audience.subscription_status_watch_time_pct["구독 중"].toFixed(0)}%
            </span>
          </div>
          <div className="flex items-center justify-between text-[11.5px]">
            <span className="text-white/45">고유 시청자</span>
            <span className="num font-semibold text-white/70">{fmtInt(data.audience.unique_reach_28d)}명</span>
          </div>
        </div>

        <p className="mt-3 text-[11px] leading-relaxed text-white/35">
          재방문 시청자의 CTR은{" "}
          <span className="num text-white/60">{fmtPct(newVsReturning[1]?.ctr_pct ?? null, 2)}</span>로 신규(
          {fmtPct(newVsReturning[0]?.ctr_pct ?? null, 2)})보다 높지만 모수는{" "}
          {fmtInt(newVsReturning[1]?.views ?? 0)}회뿐입니다.
        </p>
      </Card>

      {/* age */}
      <Card className="p-5 sm:p-6">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-[15px] font-semibold text-white">연령대</h3>
            <p className="mt-1 text-[12px] text-white/45">조회수 비중 · 평균 시청률</p>
          </div>
          <Pill tone="brand">{ageGroups[0]?.age_group} 최다</Pill>
        </div>

        <div className="mt-4 space-y-2.5">
          {ageGroups.map((a) => (
            <div key={a.age_group}>
              <div className="mb-1 flex items-baseline justify-between text-[12px]">
                <span className="text-white/70">{a.age_group}</span>
                <span className="num text-white/85">
                  {a.views_share_pct.toFixed(1)}%
                  <span className="ml-1.5 text-[10.5px] text-white/30">시청률 {a.avg_view_percentage.toFixed(0)}%</span>
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${(a.views_share_pct / (ageGroups[0]?.views_share_pct || 1)) * 100}%`,
                    background: `linear-gradient(90deg, rgba(139,92,246,0.55), ${a.views_share_pct >= 30 ? "#ff3d81" : "rgba(255,61,129,0.65)"})`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        <p className="mt-3 text-[10.5px] leading-relaxed text-white/30">
          {ageGroups[0]?.age_group}가 {ageGroups[0]?.views_share_pct.toFixed(1)}%로 가장 큰 비중이고, {
            ageGroups[1]?.age_group
          }{" "}
          ({ageGroups[1]?.views_share_pct.toFixed(1)}%)가 뒤를 잇습니다. 평균 시청률은 {bestRetention?.age_group}에서{" "}
          {bestRetention?.avg_view_percentage.toFixed(0)}%로 가장 높습니다.
        </p>
      </Card>

      {/* device + captions */}
      <Card className="p-5 sm:p-6 lg:col-span-2">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h3 className="text-[15px] font-semibold text-white">기기별 시청 & 자막</h3>
            <p className="mt-1 text-[12px] text-white/45">조회수·시청 시간 비중 (28일)</p>
          </div>
          <Pill tone="muted">모바일 중심</Pill>
        </div>

        <div className="mt-4 grid gap-5 sm:grid-cols-2">
          <div className="space-y-3">
            {devices.map((d, i) => (
              <div key={d.device}>
                <div className="mb-1 flex items-baseline justify-between text-[12px]">
                  <span className="text-white/70">{d.device}</span>
                  <span className="num text-white/85">
                    {fmtInt(d.views)}
                    <span className="ml-1.5 text-[11px] text-pulse-rose">{d.pct.toFixed(1)}%</span>
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-white/[0.06]">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${Math.max(1.5, (d.views / deviceMax) * 100)}%`,
                      background: ["#ff3d81", "#8b5cf6", "#2dd4bf", "#38bdf8"][i % 4],
                      opacity: 0.9 - i * 0.12,
                    }}
                  />
                </div>
              </div>
            ))}
            <div className="pt-1 text-[10.5px] text-white/30">
              시청 시간 비중:{" "}
              {Object.entries(data.audience.device_watch_time_pct)
                .map(([k, v]) => `${k} ${fmtDec(v, 1)}%`)
                .join(" · ")}
            </div>
          </div>

          <div className="space-y-3">
            <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
              <div className="text-[11px] uppercase tracking-wide text-white/35">자막 언어</div>
              <div className="mt-2 space-y-1.5">
                {Object.entries(data.audience.caption_language_28d).map(([k, v]) => (
                  <div key={k} className="flex items-center justify-between text-[12px]">
                    <span className="text-white/65">{k}</span>
                    <span className="num font-semibold text-white/85">{fmtDec(v, 1)}%</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
              <div className="text-[11px] uppercase tracking-wide text-white/35">시청자를 끌어온 영상 (90일)</div>
              <ul className="mt-1.5 space-y-1.5">
                {data.audience.audience_driving_videos_90d.slice(0, 3).map((v) => (
                  <li key={v.title} className="flex items-start gap-2 text-[11.5px] leading-snug text-white/60">
                    <span className="mt-0.5 shrink-0 rounded bg-white/[0.06] px-1 text-[9.5px] text-white/45">{v.level}</span>
                    <span className="line-clamp-2">{v.title}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
