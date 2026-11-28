"use client";

import { useMemo, useState } from "react";
import { Pill } from "@/components/ui";
import { flagged, fmtDateFull, fmtInt, fmtPct, periodRange, rowFlags, totals, type Video } from "@/lib/analytics";
import { data } from "@/lib/analytics";

type SortKey =
  | "views_28d"
  | "views_lifetime"
  | "likes_28d"
  | "comments"
  | "ctr_pct_28d"
  | "thumbnail_impressions_28d"
  | "watch_hours_28d"
  | "published_date_kst"
  | "duration_sec";

type FilterKey = "all" | "top" | "issue" | "private";

const filters: { key: FilterKey; label: string; count: number }[] = [
  { key: "all", label: "전체", count: data.videos.length },
  { key: "top", label: "상위 성과", count: flagged.top.length },
  {
    key: "issue",
    label: "저조·이상치",
    count: data.videos.filter(
      (v) => v.views_28d === 0 || (v.ctr_pct_28d !== null && v.ctr_pct_28d < 0.5 && (v.thumbnail_impressions_28d ?? 0) >= 1000),
    ).length,
  },
  { key: "private", label: "비공개", count: flagged.private.length },
];

const columns: { key: SortKey; label: string; align: "left" | "right"; className?: string }[] = [
  { key: "published_date_kst", label: "게시일", align: "right" },
  { key: "duration_sec", label: "길이", align: "right", className: "hidden sm:table-cell" },
  { key: "views_28d", label: "조회수 28일", align: "right" },
  { key: "views_lifetime", label: "누적 조회", align: "right", className: "hidden md:table-cell" },
  { key: "likes_28d", label: "좋아요", align: "right" },
  { key: "comments", label: "댓글", align: "right", className: "hidden lg:table-cell" },
  { key: "ctr_pct_28d", label: "노출 CTR", align: "right" },
  { key: "thumbnail_impressions_28d", label: "노출", align: "right", className: "hidden xl:table-cell" },
  { key: "watch_hours_28d", label: "시청 시간", align: "right", className: "hidden xl:table-cell" },
];

const toneClass: Record<string, string> = {
  good: "border-emerald-400/25 bg-emerald-400/10 text-emerald-300",
  warn: "border-amber-400/25 bg-amber-400/10 text-amber-300",
  bad: "border-rose-400/25 bg-rose-400/10 text-rose-300",
  muted: "border-white/10 bg-white/[0.05] text-white/45",
};

const cmp = (a: Video, b: Video, key: SortKey, dir: 1 | -1) => {
  const av = a[key];
  const bv = b[key];
  if (av === null && bv === null) return 0;
  if (av === null) return 1; // nulls always last
  if (bv === null) return -1;
  if (typeof av === "string" || typeof bv === "string") {
    return String(av).localeCompare(String(bv)) * dir;
  }
  return (Number(av) - Number(bv)) * dir;
};

export default function ShortsTable() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<FilterKey>("all");
  const [sort, setSort] = useState<{ key: SortKey; dir: 1 | -1 }>({ key: "views_28d", dir: -1 });

  const rows = useMemo(() => {
    let list = [...data.videos];

    if (filter === "top") list = list.filter((v) => flagged.top.includes(v));
    if (filter === "private") list = list.filter((v) => v.visibility !== "공개");
    if (filter === "issue")
      list = list.filter(
        (v) =>
          v.views_28d === 0 ||
          (v.ctr_pct_28d !== null && v.ctr_pct_28d < 0.5 && (v.thumbnail_impressions_28d ?? 0) >= 1000) ||
          v.visibility !== "공개",
      );

    const q = query.trim().toLowerCase();
    if (q) list = list.filter((v) => v.title.toLowerCase().includes(q) || v.video_id.toLowerCase().includes(q));

    return list.sort((a, b) => cmp(a, b, sort.key, sort.dir));
  }, [query, filter, sort]);

  const clickSort = (key: SortKey) =>
    setSort((s) => (s.key === key ? { key, dir: s.dir === -1 ? 1 : -1 } : { key, dir: -1 }));

  const visibleViews = rows.reduce((a, v) => a + (v.views_28d ?? 0), 0);
  const visibleLikes = rows.reduce((a, v) => a + (v.likes_28d ?? 0), 0);

  return (
    <div className="overflow-hidden rounded-2xl border border-white/[0.07] bg-ink-850/70 card-sheen backdrop-blur-sm">
      <div className="flex flex-col gap-3 p-5 sm:p-6 sm:pb-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="flex items-center gap-2 text-[15px] font-semibold text-white">
              전체 Shorts 성과
              <span className="num rounded-md border border-white/10 bg-white/[0.04] px-1.5 py-0.5 text-[11px] font-medium text-white/55">
                {data.videos.length}개
              </span>
            </h3>
            <p className="mt-1 text-[12px] text-white/45">
              제목·ID 검색, 컬럼 클릭 정렬 · 28일 합계 조회 {fmtInt(totals.views28)}회 / 좋아요 {fmtInt(totals.likes)}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <Pill tone="good">공개 {totals.publicVideos}</Pill>
            <Pill tone="muted">비공개 {totals.privateVideos}</Pill>
            <Pill tone="warn">저조·이상치 {flagged.zero.length + flagged.lowCtr.length}</Pill>
          </div>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {filters.map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={() => setFilter(f.key)}
                className={`rounded-lg border px-2.5 py-1 text-[11.5px] font-medium transition-colors ${
                  filter === f.key
                    ? "border-pulse-pink/40 bg-pulse-pink/15 text-pulse-rose"
                    : "border-white/10 bg-white/[0.03] text-white/50 hover:border-white/20 hover:text-white/75"
                }`}
              >
                {f.label}
                <span className="num ml-1 text-[10.5px] opacity-60">{f.count}</span>
              </button>
            ))}
          </div>

          <div className="relative">
            <span className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-[12px] text-white/30">⌕</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="영상 제목·ID 검색"
              className="w-full rounded-lg border border-white/10 bg-white/[0.03] py-1.5 pl-7 pr-2.5 text-[12px] text-white/85 placeholder:text-white/25 focus:border-pulse-pink/40 focus:outline-none focus:ring-1 focus:ring-pulse-pink/30 sm:w-56"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-[10.5px] text-white/30 sm:hidden">
          <label htmlFor="sort">정렬</label>
          <select
            id="sort"
            value={sort.key}
            onChange={(e) => setSort({ key: e.target.value as SortKey, dir: -1 })}
            className="rounded-md border border-white/10 bg-ink-800 px-2 py-1 text-[11px] text-white/70"
          >
            {columns.map((c) => (
              <option key={c.key} value={c.key}>
                {c.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="max-h-[620px] overflow-auto thin-scroll">
        <table className="w-full min-w-[660px] border-collapse text-left">
          <thead className="sticky top-0 z-10 bg-ink-900/95 backdrop-blur">
            <tr className="text-[10.5px] uppercase tracking-wide text-white/35">
              <th className="px-4 py-2 font-medium">#</th>
              <th className="min-w-[240px] px-2 py-2 font-medium">영상</th>
              {columns.map((c) => (
                <th key={c.key} className={`px-2 py-2 font-medium ${c.align === "right" ? "text-right" : ""} ${c.className ?? ""}`}>
                  <button
                    type="button"
                    onClick={() => clickSort(c.key)}
                    className={`inline-flex items-center gap-1 transition-colors hover:text-white/80 ${
                      sort.key === c.key ? "text-pulse-rose" : ""
                    }`}
                  >
                    {c.label}
                    <span className={sort.key === c.key ? "opacity-100" : "opacity-25"}>
                      {sort.key === c.key ? (sort.dir === -1 ? "↓" : "↑") : "↕"}
                    </span>
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((v, i) => {
              const tags = rowFlags(v);
              const isTop = tags.some((t) => t.key === "top");
              return (
                <tr
                  key={v.video_id}
                  className={`group border-t border-white/[0.05] transition-colors hover:bg-white/[0.035] ${
                    isTop ? "bg-pulse-pink/[0.045]" : ""
                  }`}
                >
                  <td className="num px-4 py-2 text-[11px] text-white/25">{i + 1}</td>
                  <td className="max-w-[380px] px-2 py-2">
                    <a
                      href={v.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="block truncate text-[12.5px] font-medium text-white/85 hover:text-pulse-rose"
                      title={v.title}
                    >
                      {v.title}
                    </a>
                    <div className="mt-0.5 flex flex-wrap items-center gap-1">
                      <span className="font-mono text-[9.5px] text-white/25">{v.video_id}</span>
                      {tags.map((t) => (
                        <span
                          key={t.key}
                          className={`rounded border px-1 py-px text-[9px] font-medium leading-3 ${toneClass[t.tone]}`}
                        >
                          {t.label}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="num px-2 py-2 text-right text-[11.5px] text-white/50">{fmtDateFull(v.published_date_kst)}</td>
                  <td className="num hidden px-2 py-2 text-right text-[11.5px] text-white/50 sm:table-cell">
                    {v.duration_sec === null ? "—" : `${v.duration_sec}s`}
                  </td>
                  <td className="num px-2 py-2 text-right text-[12px] font-semibold text-white/90">
                    {v.views_28d === null ? <span className="text-white/25">—</span> : fmtInt(v.views_28d)}
                  </td>
                  <td className="num hidden px-2 py-2 text-right text-[11.5px] text-white/55 md:table-cell">
                    {v.views_lifetime === null ? "—" : fmtInt(v.views_lifetime)}
                  </td>
                  <td className="num px-2 py-2 text-right text-[11.5px] text-white/65">
                    {v.likes_28d === null ? "—" : fmtInt(v.likes_28d)}
                  </td>
                  <td className="num hidden px-2 py-2 text-right text-[11.5px] text-white/50 lg:table-cell">{v.comments}</td>
                  <td className="num px-2 py-2 text-right text-[11.5px]">
                    {v.ctr_pct_28d === null ? (
                      <span className="text-white/25">—</span>
                    ) : (
                      <span
                        className={
                          v.ctr_pct_28d >= 3
                            ? "text-emerald-300"
                            : v.ctr_pct_28d < 0.5
                              ? "text-amber-300"
                              : "text-white/70"
                        }
                      >
                        {fmtPct(v.ctr_pct_28d, 2)}
                      </span>
                    )}
                  </td>
                  <td className="num hidden px-2 py-2 text-right text-[11.5px] text-white/45 xl:table-cell">
                    {v.thumbnail_impressions_28d === null ? "—" : fmtInt(v.thumbnail_impressions_28d)}
                  </td>
                  <td className="num hidden px-2 py-2 text-right text-[11.5px] text-white/45 xl:table-cell">
                    {v.watch_hours_28d === null ? "—" : `${v.watch_hours_28d.toFixed(1)}h`}
                  </td>
                </tr>
              );
            })}

            {rows.length === 0 ? (
              <tr>
                <td colSpan={11} className="px-4 py-10 text-center text-[12.5px] text-white/35">
                  조건에 맞는 영상이 없습니다.
                </td>
              </tr>
            ) : null}
          </tbody>
          <tfoot className="sticky bottom-0 bg-ink-900/95 backdrop-blur">
            <tr className="border-t border-white/10 text-[11.5px]">
              <td className="px-4 py-2.5" />
              <td className="px-2 py-2.5 font-medium text-white/60">
                {rows.length}개 표시 중 <span className="text-white/30">(전체 {data.videos.length}개)</span>
              </td>
              <td className="px-2 py-2.5" />
              <td className="hidden sm:table-cell" />
              <td className="num px-2 py-2.5 text-right font-semibold text-white/85">{fmtInt(visibleViews)}</td>
              <td className="hidden md:table-cell" />
              <td className="num px-2 py-2.5 text-right font-semibold text-white/85">{fmtInt(visibleLikes)}</td>
              <td className="hidden lg:table-cell" />
              <td className="px-2 py-2.5" />
              <td className="hidden xl:table-cell" />
              <td className="hidden xl:table-cell" />
            </tr>
          </tfoot>
        </table>
      </div>

      <div className="border-t border-white/[0.06] px-5 py-3 text-[10.5px] leading-relaxed text-white/30 sm:px-6">
        조회수·좋아요·CTR·시청 시간은 지난 28일({periodRange.start} ~ {periodRange.end}) 내보내기 값, 누적 조회·댓글은 수집 시점 콘텐츠 목록
        값입니다. 상위 성과는 28일 조회수 상위 5편, CTR 저조는 노출 1,000회 이상·CTR 0.5% 미만 기준입니다.
      </div>
    </div>
  );
}
