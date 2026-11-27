import { Card, Divider, Pill } from "@/components/ui";
import {
  data,
  flagged,
  fmtInt,
  fmtPct,
  highCtr,
  lengthBuckets,
  ov,
  privateVideo,
  topCountries,
} from "@/lib/analytics";

const kept = data.shorts_analytics.viewer_engagement_28d.swiped_away_kept_watching["계속 시청함_pct"];
const shortB = lengthBuckets[0];
const longB = lengthBuckets[1];
const feed = data.shorts_analytics.how_viewers_find_shorts_28d[0];
const search = data.shorts_analytics.how_viewers_find_shorts_28d[1];
const krShare = topCountries[0]?.share ?? 0;
const overseas = 100 - krShare;
const alert = data.channel.alerts[0];

/** 노출은 많은데 클릭이 적은 영상 (노출 3,000회 이상 · CTR 1% 미만) */
const lowCtrBigReach = [...data.videos]
  .filter((v) => (v.thumbnail_impressions_28d ?? 0) >= 3000 && v.ctr_pct_28d !== null && v.ctr_pct_28d < 1)
  .sort((a, b) => (a.ctr_pct_28d ?? 0) - (b.ctr_pct_28d ?? 0));

const actions = [
  {
    n: "01",
    title: "첫 3초에 승부 — 이탈률 65%",
    metric: `계속 시청 ${kept.toFixed(1)}%`,
    body: `시청자의 ${(100 - kept).toFixed(1)}%가 스와이프로 빠져나갑니다. 인트로·로고 없이 아티스트 얼굴 또는 훅 장면을 첫 프레임에 두고, 자막으로 "무슨 일인지"를 1초 안에 제시하세요.`,
    color: "#ff3d81",
  },
  {
    n: "02",
    title: "길이는 22~26초를 기본값으로",
    metric: `평균 조회 ${fmtInt(Math.round(shortB.avgViews))} vs ${fmtInt(Math.round(longB.avgViews))}`,
    body: `${shortB.range} 영상이 평균 조회 ${fmtInt(Math.round(shortB.avgViews))}회·평균 CTR ${fmtPct(shortB.avgCtr, 2)}로, ${longB.range}(${fmtInt(Math.round(longB.avgViews))}회·${fmtPct(longB.avgCtr, 2)})보다 앞섭니다. 48초 편은 도입부가 길어 클릭 후 이탈이 큰 것으로 보입니다.`,
    color: "#8b5cf6",
  },
  {
    n: "03",
    title: "피드 밖 검색 유입 12%를 넓히기",
    metric: `Shorts 피드 ${feed.pct?.toFixed(1)}%`,
    body: `유입의 ${feed.pct?.toFixed(1)}%가 피드, 검색은 ${search.pct?.toFixed(1)}%뿐입니다. 제목 첫머리에 아티스트명(영문)·곡명·이슈 키워드를 넣고 설명에 해시태그를 보강하면 검색·탐색 노출이 늘어날 여지가 있습니다.`,
    color: "#2dd4bf",
  },
  {
    n: "04",
    title: "노출은 많은데 클릭이 안 되는 영상 손보기",
    metric: `노출 ${fmtInt(ov.thumbnail_impressions)} · CTR ${fmtPct(ov.ctr_pct, 1)}`,
    body:
      lowCtrBigReach.length > 0
        ? `${lowCtrBigReach
            .slice(0, 3)
            .map((v) => `${v.ctr_pct_28d?.toFixed(2)}%`)
            .join(" · ")} — 노출 3,000회 이상인데 CTR 1% 미만인 ${lowCtrBigReach.length}편이 있습니다. 제목·첫 프레임을 바꿔 재노출을 노려볼 구간입니다.`
        : "노출 대비 CTR이 낮은 영상은 아직 없습니다.",
    color: "#fbbf24",
  },
  {
    n: "05",
    title: "해외 65.9% — 자막으로 붙잡기",
    metric: `KR ${krShare.toFixed(1)}%`,
    body: `조회의 ${overseas.toFixed(1)}%가 해외(미국 ${topCountries[1]?.share.toFixed(1)}%·인도네시아 ${topCountries[2]?.share.toFixed(1)}%·일본 ${topCountries[3]?.share.toFixed(1)}%)입니다. 그런데 자막 없음이 ${data.audience.caption_language_28d["자막 없음"]?.toFixed(1)}%, 영어 자막은 ${data.audience.caption_language_28d["영어"]?.toFixed(1)}%뿐입니다. 영어 자막을 기본으로 얹는 것만으로 해외 시청 지속이 달라질 수 있습니다.`,
    color: "#38bdf8",
  },
];

export default function InsightsSection() {
  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)]">
      {/* action items */}
      <Card className="p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-[15px] font-semibold text-white">데이터가 말하는 개선 포인트</h3>
            <p className="mt-1 text-[12px] text-white/45">28일 지표에서 바로 실행할 수 있는 5가지</p>
          </div>
          <Pill tone="brand">우선순위 순</Pill>
        </div>

        <ol className="mt-4 space-y-3">
          {actions.map((a) => (
            <li key={a.n} className="group relative rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5 transition-colors hover:border-white/15">
              <div className="flex items-start gap-3">
                <span
                  className="num mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[11px] font-bold"
                  style={{ color: a.color, background: `${a.color}18`, border: `1px solid ${a.color}33` }}
                >
                  {a.n}
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="text-[13.5px] font-semibold text-white/90">{a.title}</h4>
                    <span className="num rounded-md bg-black/30 px-1.5 py-0.5 text-[10.5px] font-medium" style={{ color: a.color }}>
                      {a.metric}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-white/50">{a.body}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>

        <Divider className="my-4" />

        <div className="flex flex-wrap items-center gap-2 text-[11.5px] text-white/40">
          <span className="font-medium text-white/60">CTR 상위 영상</span>
          {highCtr.map((v) => (
            <span key={v.video_id} className="inline-flex items-center gap-1 rounded-md border border-white/[0.07] bg-white/[0.03] px-1.5 py-0.5">
              <span className="num font-semibold text-emerald-300">{fmtPct(v.ctr_pct_28d, 2)}</span>
              <span className="max-w-[190px] truncate text-white/45">{v.title.replace(" #Shorts", "")}</span>
            </span>
          ))}
        </div>
      </Card>

      {/* alerts + notes */}
      <div className="space-y-4">
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <h3 className="text-[15px] font-semibold text-white">채널 알림 · 특이사항</h3>
            <Pill tone="good">경고 0건</Pill>
          </div>

          <div className="mt-3 space-y-3">
            {/* copyright */}
            {alert ? (
              <div className="rounded-xl border border-amber-400/20 bg-amber-400/[0.06] p-3">
                <div className="flex items-center gap-1.5">
                  <span className="text-[11px] text-amber-300">⚠</span>
                  <span className="text-[11.5px] font-semibold text-amber-200">동영상 차단 · {alert.severity}</span>
                </div>
                <p className="mt-1.5 text-[12px] leading-snug text-white/70">{alert.video_title.replace(" #Shorts", "")}</p>
                <p className="mt-1 text-[10.5px] text-white/35">
                  {alert.blocked_since_kst} 차단 · 채널 경고 {alert.channel_strikes}건
                </p>
                <p className="mt-1.5 border-t border-amber-400/15 pt-1.5 text-[10.5px] leading-relaxed text-white/40">
                  {alert.studio_wording} {alert.note}
                </p>
              </div>
            ) : null}

            {/* private */}
            {privateVideo ? (
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                <div className="flex items-center gap-1.5">
                  <span className="text-[11px] text-white/40">◼</span>
                  <span className="text-[11.5px] font-semibold text-white/70">비공개 상태 1편</span>
                </div>
                <p className="mt-1.5 text-[12px] leading-snug text-white/60">{privateVideo.title.replace(" #Shorts", "")}</p>
                <p className="mt-1 text-[10.5px] text-white/35">
                  {privateVideo.published_date_kst} · {privateVideo.note ?? "비공개"} · 누적 {fmtInt(privateVideo.views_lifetime)}회
                </p>
              </div>
            ) : null}

            {/* zero-view public */}
            {flagged.zero.filter((v) => v.visibility === "공개").length > 0 ? (
              <div className="rounded-xl border border-rose-400/20 bg-rose-400/[0.06] p-3">
                <div className="flex items-center gap-1.5">
                  <span className="text-[11px] text-rose-300">●</span>
                  <span className="text-[11.5px] font-semibold text-rose-200">
                    조회수 0 공개 영상 {flagged.zero.filter((v) => v.visibility === "공개").length}편
                  </span>
                </div>
                <ul className="mt-1.5 space-y-1">
                  {flagged.zero
                    .filter((v) => v.visibility === "공개")
                    .map((v) => (
                      <li key={v.video_id} className="flex items-start justify-between gap-2 text-[11px] text-white/55">
                        <span className="line-clamp-1">{v.title.replace(" #Shorts", "")}</span>
                        <span className="num shrink-0 text-white/30">노출 {fmtInt(v.thumbnail_impressions_28d)}</span>
                      </li>
                    ))}
                </ul>
                <p className="mt-1.5 text-[10.5px] leading-relaxed text-white/35">
                  노출 자체가 거의 없어 피드에 안 올라간 케이스입니다. 제목·첫 프레임을 바꿔 다시 올리거나 삭제를 검토하세요.
                </p>
              </div>
            ) : null}

            {/* latest short */}
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
              <div className="flex items-center justify-between">
                <span className="text-[11.5px] font-semibold text-white/70">가장 최근 업로드</span>
                <span className="num text-[10.5px] text-white/35">{data.dashboard.latest_short.elapsed}</span>
              </div>
              <p className="mt-1.5 line-clamp-2 text-[12px] leading-snug text-white/60">
                {data.dashboard.latest_short.title.replace(" #Shorts", "")}
              </p>
              <div className="num mt-1 flex items-center gap-2 text-[11px]">
                <span className="font-semibold text-white/85">{fmtInt(data.dashboard.latest_short.views)}회</span>
                <span className="text-white/30">·</span>
                <span className="text-white/45">좋아요 {data.dashboard.latest_short.likes}</span>
                <span className="text-white/30">·</span>
                <span className="text-white/45">{data.dashboard.latest_short.views_vs_typical}</span>
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-5">
          <h3 className="text-[13px] font-semibold text-white/85">데이터 기준과 한계</h3>
          <ul className="mt-2 space-y-1.5 text-[10.5px] leading-relaxed text-white/35">
            <li>· {data.meta.source}</li>
            <li>· {data.meta.note_metric_change}</li>
            <li>· {data.meta.sum_check}</li>
            <li>· {data.meta.handle_note}</li>
            <li>· 90일 지표는 28일과 동일 — {data.overview["90d"].note}</li>
            <li>· 시청 시간대·알림 구독자·시청 채널 지표는 Studio에서 &lsquo;데이터 불충분&rsquo;으로 표시됩니다.</li>
          </ul>
        </Card>
      </div>
    </div>
  );
}
