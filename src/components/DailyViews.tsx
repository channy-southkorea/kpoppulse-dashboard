import { Card, Pill } from "@/components/ui";
import { daily, dailyStats, data, fmtDate, fmtInt, periodRange } from "@/lib/analytics";

const max = dailyStats.max;
const change = dailyStats.prev7 > 0 ? ((dailyStats.last7 - dailyStats.prev7) / dailyStats.prev7) * 100 : 0;

export default function DailyViews() {
  const last7Start = daily.length - 7;

  return (
    <Card className="p-5 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-[15px] font-semibold text-white">일별 조회수 추이</h3>
            <Pill tone={change >= 0 ? "good" : "bad"}>
              최근 7일 {change >= 0 ? "+" : ""}
              {change.toFixed(1)}%
            </Pill>
          </div>
          <p className="mt-1 text-[12.5px] text-white/45">
            최근 7일 {fmtInt(dailyStats.last7)}회 · 직전 7일 {fmtInt(dailyStats.prev7)}회 · 28일 합계{" "}
            <span className="num text-white/70">{fmtInt(data.overview.daily_views_sum)}</span>회
          </p>
        </div>
        <div className="flex gap-4 text-[11.5px]">
          <div>
            <div className="text-white/35">최고</div>
            <div className="num mt-0.5 font-semibold text-pulse-rose">
              {fmtInt(dailyStats.best.views)}회
              <span className="ml-1 font-normal text-white/35">{fmtDate(dailyStats.best.date)}</span>
            </div>
          </div>
          <div className="border-l border-white/10 pl-4">
            <div className="text-white/35">일평균</div>
            <div className="num mt-0.5 font-semibold text-white/80">{fmtInt(dailyStats.avg)}회</div>
          </div>
          <div className="border-l border-white/10 pl-4">
            <div className="text-white/35">최저</div>
            <div className="num mt-0.5 font-semibold text-white/60">
              {fmtInt(dailyStats.worst.views)}회
              <span className="ml-1 font-normal text-white/35">{fmtDate(dailyStats.worst.date)}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="relative mt-6">
        {/* gridlines */}
        <div className="pointer-events-none absolute inset-0 flex flex-col justify-between" aria-hidden="true">
          {[max, max * 0.75, max * 0.5, max * 0.25, 0].map((v) => (
            <div key={v} className="flex items-center gap-2">
              <span className="num w-10 shrink-0 text-right text-[9.5px] text-white/20">{fmtInt(v)}</span>
              <span className="h-px flex-1 bg-white/[0.06]" />
            </div>
          ))}
        </div>

        <div className="relative ml-12 flex h-[188px] items-end gap-[3px]">
          {/* last-7-days band */}
          <div
            className="pointer-events-none absolute bottom-0 top-0 rounded-t-md bg-white/[0.03]"
            style={{ left: `${(last7Start / daily.length) * 100}%`, width: `${(7 / daily.length) * 100}%` }}
          />

          {daily.map((d, i) => {
            const h = Math.max(1.5, (d.views / max) * 100);
            const isBest = d.date === dailyStats.best.date;
            const isLastWeek = i >= last7Start;
            return (
              <div key={d.date} className="group relative flex h-full flex-1 items-end">
                <div
                  className="w-full rounded-t-[3px] transition-all duration-300 group-hover:brightness-125"
                  style={{
                    height: `${h}%`,
                    background: isBest
                      ? "linear-gradient(180deg,#ff7aa8,#ff3d81)"
                      : isLastWeek
                        ? "linear-gradient(180deg,rgba(255,61,129,0.75),rgba(139,92,246,0.35))"
                        : "linear-gradient(180deg,rgba(255,255,255,0.26),rgba(139,92,246,0.16))",
                    boxShadow: isBest ? "0 0 16px rgba(255,61,129,0.55)" : undefined,
                  }}
                />
                {/* tooltip */}
                <div className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-1 hidden -translate-x-1/2 whitespace-nowrap rounded-md border border-white/10 bg-ink-800 px-2 py-1 text-center shadow-xl group-hover:block">
                  <div className="num text-[11px] font-semibold text-white">{fmtInt(d.views)}회</div>
                  <div className="num text-[9.5px] text-white/40">{d.date}</div>
                </div>
                <span className="sr-only">
                  {d.date}: {d.views}회
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* x labels */}
      <div className="ml-12 mt-1.5 flex gap-[3px]">
        {daily.map((d, i) => (
          <div key={d.date} className="num flex-1 text-center text-[9px] text-white/25">
            {i % 4 === 0 || i === daily.length - 1 ? fmtDate(d.date) : ""}
          </div>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3 text-[10.5px] text-white/35">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-sm bg-gradient-to-b from-pulse-rose to-pulse-pink" /> 최고 기록일
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-sm bg-gradient-to-b from-pulse-pink/75 to-violet-500/35" /> 최근 7일
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-sm bg-white/25" /> 그 외
        </span>
        <span className="ml-auto text-white/25">데이터: Studio 일별 조회수 ({periodRange.start} ~ {periodRange.end})</span>
      </div>
    </Card>
  );
}
