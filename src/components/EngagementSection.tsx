import { Card, MetricRow, Pill, Ring } from "@/components/ui";
import { engagement, fmtDec, fmtDec as d, fmtInt, fmtPct, lengthBucketMaxViews, lengthBuckets } from "@/lib/analytics";

const kept = engagement["계속 시청함_pct"];
const swiped = engagement["이탈함_pct"];

const shortB = lengthBuckets[0];
const longB = lengthBuckets[1];

export default function EngagementSection() {
  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
      {/* keep watching */}
      <Card className="flex flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-[15px] font-semibold text-white">계속 시청 vs 이탈</h3>
            <p className="mt-1 text-[12px] text-white/45">시청자가 스와이프한 뒤 남은 비율 (28일)</p>
          </div>
          <Pill tone="warn">이탈 우세</Pill>
        </div>

        <div className="mt-4 flex flex-1 items-center justify-center">
          <Ring
            segments={[
              { value: kept, color: "#ff3d81", label: "계속 시청함" },
              { value: swiped, color: "rgba(255,255,255,0.16)", label: "이탈함" },
            ]}
            size={176}
            thickness={18}
          >
            <span className="num text-3xl font-bold tracking-tight text-white">{kept.toFixed(1)}%</span>
            <span className="mt-0.5 text-[11px] text-white/45">계속 시청함</span>
            <span className="num mt-1 rounded-full bg-white/[0.06] px-2 py-0.5 text-[10px] text-white/40">
              이탈 {swiped.toFixed(1)}%
            </span>
          </Ring>
        </div>

        <div className="mt-4 space-y-2 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
          <div className="flex items-center justify-between text-[12px]">
            <span className="inline-flex items-center gap-1.5 text-white/60">
              <span className="h-2 w-2 rounded-full bg-pulse-pink" /> 계속 시청
            </span>
            <span className="num font-semibold text-white/85">{kept.toFixed(1)}%</span>
          </div>
          <div className="flex items-center justify-between text-[12px]">
            <span className="inline-flex items-center gap-1.5 text-white/60">
              <span className="h-2 w-2 rounded-full bg-white/20" /> 이탈
            </span>
            <span className="num font-semibold text-white/60">{swiped.toFixed(1)}%</span>
          </div>
          <p className="pt-1 text-[11px] leading-relaxed text-white/35">
            시청자 10명 중 약 {(kept / 10).toFixed(1)}명이 스와이프하지 않고 계속 봤습니다. 나머지 {(swiped / 10).toFixed(1)}
            명은 첫 화면에서 이탈한 셈이라, 첫 3초 안에 볼 이유를 주는 구성이 관건입니다.
          </p>
        </div>
      </Card>

      {/* length comparison */}
      <Card className="p-5 sm:p-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h3 className="text-[15px] font-semibold text-white">영상 길이별 성과 비교</h3>
            <p className="mt-1 text-[12px] text-white/45">
              같은 채널·같은 소재에서 길이만 다른 두 그룹 (28일 조회수 기준)
            </p>
          </div>
          <Pill tone="violet">{shortB.videos + longB.videos}개 영상 분석</Pill>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {lengthBuckets.map((b) => {
            const isShort = b.key === "short";
            return (
              <div
                key={b.key}
                className="relative overflow-hidden rounded-xl border p-3.5"
                style={{
                  borderColor: isShort ? "rgba(255,61,129,0.28)" : "rgba(139,92,246,0.28)",
                  background: isShort
                    ? "linear-gradient(160deg, rgba(255,61,129,0.10), rgba(255,61,129,0.02))"
                    : "linear-gradient(160deg, rgba(139,92,246,0.10), rgba(139,92,246,0.02))",
                }}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[12.5px] font-semibold text-white/85">{b.range}</span>
                    <span className="ml-1.5 text-[11px] text-white/40">{b.label}</span>
                  </div>
                  <span className="num rounded-md bg-black/25 px-1.5 py-0.5 text-[10.5px] text-white/55">
                    {b.videos}개
                  </span>
                </div>

                <div className="num mt-3 text-[26px] font-bold leading-none text-white">
                  {fmtInt(Math.round(b.avgViews))}
                  <span className="ml-1 text-[11px] font-normal text-white/40">평균 조회</span>
                </div>

                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.07]">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${(b.avgViews / lengthBucketMaxViews) * 100}%`,
                      background: `linear-gradient(90deg, ${b.color}66, ${b.color})`,
                    }}
                  />
                </div>

                <dl className="mt-3">
                  <MetricRow label="조회수 합계" value={`${fmtInt(b.totalViews)}회`} />
                  <MetricRow label="중앙값" value={`${fmtInt(Math.round(b.medianViews))}회`} />
                  <MetricRow label="평균 CTR" value={fmtPct(b.avgCtr, 2)} />
                  <MetricRow label="좋아요" value={fmtInt(b.totalLikes)} />
                  <MetricRow label="시청 시간" value={`${d(b.watchHours, 1)}h`} />
                </dl>
              </div>
            );
          })}
        </div>

        <div className="mt-4 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
          <p className="text-[12px] leading-relaxed text-white/55">
            <span className="font-semibold text-white/85">읽는 법 —</span> {shortB.range} 영상은 평균{" "}
            <span className="num font-semibold text-pulse-rose">{fmtInt(Math.round(shortB.avgViews))}회</span>·평균 CTR{" "}
            <span className="num font-semibold text-pulse-rose">{fmtPct(shortB.avgCtr, 2)}</span>, {longB.range} 영상은 평균{" "}
            <span className="num font-semibold text-violet-300">{fmtInt(Math.round(longB.avgViews))}회</span>·평균 CTR{" "}
            <span className="num font-semibold text-violet-300">{fmtPct(longB.avgCtr, 2)}</span>. 평균 조회는{" "}
            {shortB.avgViews > longB.avgViews ? "짧은 편" : "긴 편"}이{" "}
            <span className="num">
              {fmtDec(Math.abs(shortB.avgViews - longB.avgViews) / Math.max(longB.avgViews, 1) * 100, 0)}%
            </span>{" "}
            높지만, 중앙값은 {shortB.medianViews > longB.medianViews ? "짧은 편" : "긴 편"}이 높아 상위 몇 편의 편차가 큽니다.
          </p>
        </div>
      </Card>
    </div>
  );
}
