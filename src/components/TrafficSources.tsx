import { Card, Pill } from "@/components/ui";
import { data, fmtInt, fmtPct, traffic, trafficRest, trafficTotalViews } from "@/lib/analytics";

const find = data.shorts_analytics.how_viewers_find_shorts_28d;
const palette = ["#ff3d81", "#8b5cf6", "#2dd4bf", "#38bdf8", "#fbbf24", "#a3e635"];

const shown = traffic.slice(0, 6);
const restViews = trafficRest.reduce((a, b) => a + b.views, 0);

export default function TrafficSources() {
  const feed = find[0];
  const search = find[1];

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
      {/* how viewers find */}
      <Card className="p-5 sm:p-6">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-[15px] font-semibold text-white">시청자는 어떻게 찾아오나</h3>
            <p className="mt-1 text-[12px] text-white/45">Shorts 유입 경로 비중 (28일)</p>
          </div>
          <Pill tone="brand">피드 의존</Pill>
        </div>

        <div className="mt-5 flex h-3 w-full overflow-hidden rounded-full bg-white/[0.05]">
          {find.map((f, i) => (
            <div
              key={f.source}
              className="h-full"
              style={{
                width: `${f.pct ?? 0}%`,
                background: palette[i % palette.length],
                opacity: i === 0 ? 1 : 0.85,
              }}
              title={`${f.source} ${f.pct ?? 0}%`}
            />
          ))}
        </div>

        <ul className="mt-4 space-y-2.5">
          {find.map((f, i) => (
            <li key={f.source} className="flex items-center gap-2.5">
              <span
                className="h-2 w-2 shrink-0 rounded-full"
                style={{ background: palette[i % palette.length], boxShadow: `0 0 8px ${palette[i % palette.length]}66` }}
              />
              <span className="flex-1 text-[12.5px] text-white/70">{f.source}</span>
              <span className="num text-[12.5px] font-semibold text-white/90">
                {f.pct === null ? "—" : `${f.pct.toFixed(1)}%`}
              </span>
              <span className="num w-16 text-right text-[10.5px] text-white/30">
                {f.pct === null ? "0.1% 미만" : ""}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-4 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3 text-[12px] leading-relaxed text-white/50">
          유입의 <span className="num font-semibold text-pulse-rose">{feed.pct?.toFixed(1)}%</span>가 Shorts 피드이고, 검색은{" "}
          <span className="num font-semibold text-white/80">{search.pct?.toFixed(1)}%</span>입니다. 검색 유입은 영상 제목·설명의
          키워드에 민감하므로, 제목에 아티스트명과 이슈 키워드를 함께 넣는 것이 유일한 검색 확장 통로입니다.
        </div>

        <div className="mt-3 flex items-center justify-between text-[11px] text-white/35">
          <span>YouTube 제품별 조회</span>
          <span className="num text-white/55">
            {data.audience.youtube_product_views_28d.map((p) => `${p.product} ${fmtInt(p.views)}`).join(" · ")}
          </span>
        </div>
      </Card>

      {/* traffic source table */}
      <Card className="p-5 sm:p-6">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-[15px] font-semibold text-white">트래픽 소스별 성과</h3>
            <p className="mt-1 text-[12px] text-white/45">조회수·시청 시간·노출 CTR (28일)</p>
          </div>
          <Pill tone="muted">{fmtInt(trafficTotalViews)}회 합계</Pill>
        </div>

        <div className="mt-4 overflow-x-auto thin-scroll">
          <table className="w-full min-w-[430px] border-collapse text-left">
            <thead>
              <tr className="text-[10.5px] uppercase tracking-wide text-white/30">
                <th className="pb-2 font-medium">소스</th>
                <th className="pb-2 text-right font-medium">조회수</th>
                <th className="pb-2 text-right font-medium">비중</th>
                <th className="pb-2 text-right font-medium">시청 시간</th>
                <th className="pb-2 text-right font-medium">노출 CTR</th>
              </tr>
            </thead>
            <tbody>
              {shown.map((t, i) => {
                const share = (t.views / trafficTotalViews) * 100;
                return (
                  <tr key={t.source} className="border-t border-white/[0.06]">
                    <td className="py-2 pr-2">
                      <span className="flex items-center gap-2">
                        <span
                          className="h-1.5 w-6 shrink-0 rounded-full"
                          style={{ background: palette[i % palette.length], opacity: i > 1 ? 0.55 : 1 }}
                        />
                        <span className="text-[12.5px] text-white/75">{t.source}</span>
                      </span>
                    </td>
                    <td className="num py-2 text-right text-[12.5px] font-semibold text-white/90">{fmtInt(t.views)}</td>
                    <td className="num py-2 text-right text-[12px] text-white/55">{share.toFixed(1)}%</td>
                    <td className="num py-2 text-right text-[12px] text-white/55">{t.watch_hours.toFixed(1)}h</td>
                    <td className="num py-2 text-right text-[12px]">
                      {t.ctr_pct === null ? (
                        <span className="text-white/20">—</span>
                      ) : (
                        <span className={t.ctr_pct >= 2 ? "text-emerald-300" : t.ctr_pct < 1 ? "text-amber-300" : "text-white/75"}>
                          {fmtPct(t.ctr_pct, 2)}
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
              <tr className="border-t border-white/[0.06]">
                <td className="py-2 text-[12px] text-white/40">그 외 {traffic.length - shown.length}개 소스</td>
                <td className="num py-2 text-right text-[12px] text-white/50">{fmtInt(restViews)}</td>
                <td className="num py-2 text-right text-[12px] text-white/40">{((restViews / trafficTotalViews) * 100).toFixed(1)}%</td>
                <td className="py-2 text-right text-[12px] text-white/30">—</td>
                <td className="py-2 text-right text-[12px] text-white/30">—</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3 text-[12px] leading-relaxed text-white/50">
          탐색 기능 CTR <span className="num font-semibold text-emerald-300">{fmtPct(traffic.find((t) => t.source === "탐색 기능")?.ctr_pct ?? null, 1)}</span>
          는 채널 평균({fmtPct(data.overview["28d"].ctr_pct, 1)})보다 높지만 조회수는{" "}
          {fmtInt(traffic.find((t) => t.source === "탐색 기능")?.views ?? 0)}회뿐 — 노출 자체가 적습니다.
        </div>
      </Card>
    </div>
  );
}
