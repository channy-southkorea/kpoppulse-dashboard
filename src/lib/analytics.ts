import raw from "@/data/analytics.json";

/* ------------------------------------------------------------------ */
/* Types — mirror the YouTube Studio export in src/data/analytics.json */
/* ------------------------------------------------------------------ */

export type Alert = {
  type: string;
  severity: string;
  video_title: string;
  blocked_since_kst: string;
  studio_wording: string;
  channel_strikes: number;
  note: string;
};

export type Video = {
  video_id: string;
  title: string;
  url: string;
  published_date_kst: string;
  published_date_in_export: string | null;
  visibility: string;
  duration_sec: number | null;
  views_28d: number | null;
  views_lifetime: number | null;
  likes_28d: number | null;
  comments: number;
  watch_hours_28d: number | null;
  subscribers_gained_28d: number | null;
  thumbnail_impressions_28d: number | null;
  ctr_pct_28d: number | null;
  note?: string;
};

export type TrafficSource = {
  source: string;
  views: number;
  watch_hours: number;
  avg_view_duration: string | null;
  thumbnail_impressions: number | null;
  ctr_pct: number | null;
};

export type CountryRow = {
  country: string;
  views: number;
  watch_hours: number;
  avg_view_duration: string | null;
};

export type Analytics = {
  meta: {
    source: string;
    collected_at_kst: string;
    collected_by: string;
    signed_in_account: string;
    reporting_period_ui: string;
    reporting_period_export_filename: string;
    timezone_note: string;
    note_metric_change: string;
    rounding: string;
    handle_note: string;
    sum_check: string;
    raw_exports: string;
    build_script: string;
  };
  channel: {
    name: string;
    channel_id: string;
    handle: string;
    subscribers_total: number;
    subscribers_change_28d: number;
    monthly_viewers: number;
    monthly_viewers_display: string;
    content_type: string;
    shorts_total: number;
    status: string;
    achievements: { title: string; achieved_on: string }[];
    alerts: Alert[];
  };
  overview: {
    "28d": {
      views: number;
      watch_hours: number;
      subscribers_net_change: number;
      avg_view_duration: string;
      thumbnail_impressions: number;
      ctr_pct: number;
      likes: number;
      engaged_views_display: string;
      shorts_subscribers_change: number;
    };
    "90d": {
      views_display: string;
      watch_hours: number;
      subscribers_net_change: number;
      note: string;
    };
    last_48h_views_at_collection: number;
    daily_views: { date: string; views: number }[];
    daily_views_sum: number;
  };
  shorts_analytics: {
    viewer_engagement_28d: {
      swiped_away_kept_watching: {
        "계속 시청함_pct": number;
        "이탈함_pct": number;
      };
    };
    how_viewers_find_shorts_28d: { source: string; pct: number | null }[];
    traffic_sources_28d: TrafficSource[];
  };
  audience: {
    viewer_behavior_28d: Record<string, number>;
    new_vs_returning_views_28d: {
      segment: string;
      thumbnail_impressions: number;
      ctr_pct: number;
      views: number;
      watch_hours: number;
      avg_view_duration: string;
    }[];
    new_vs_returning_note: string;
    top_country_share_pct: Record<string, number>;
    countries_28d: CountryRow[];
    age_28d: {
      age_group: string;
      views_share_pct: number;
      avg_view_duration: string;
      avg_view_percentage: number;
      watch_hours_share_pct: number;
    }[];
    gender_28d: {
      gender: string;
      views_share_pct: number;
      avg_view_duration: string;
      avg_view_percentage: number;
      watch_hours_share_pct: number;
    }[];
    age_note: string;
    gender_note: string;
    device_views_28d: { device: string; views: number; pct: number }[];
    device_watch_time_pct: Record<string, number>;
    unique_reach_28d: number;
    youtube_product_views_28d: { product: string; views: number }[];
    subscription_status_watch_time_pct: Record<string, number>;
    caption_language_28d: Record<string, number>;
    when_viewers_are_on_youtube: unknown;
    when_viewers_are_on_youtube_status: string;
    subscribers_with_notifications: unknown;
    subscribers_with_notifications_status: string;
    channels_audience_watches: unknown;
    channels_audience_watches_status: string;
    audience_driving_videos_90d: { title: string; level: string }[];
  };
  dashboard: {
    latest_short: {
      title: string;
      video_id: string;
      views: number;
      comments: number;
      likes: number;
      elapsed: string;
      views_vs_typical: string;
    };
    recent_shorts_performance: {
      title: string;
      views: number;
      comments: number;
      likes: number;
    }[];
    realtime_top: { title: string; views_last_48h: number }[];
    recent_subscribers: number;
  };
  videos: Video[];
  notes: Record<string, string>;
};

export const data = raw as unknown as Analytics;

/* ------------------------------------------------------------------ */
/* Constants                                                           */
/* ------------------------------------------------------------------ */

/** 3개월 목표 — 작업 지시서 기준 */
export const GOALS = {
  periodLabel: "3개월",
  views: 10_000_000,
  subscribers: 500,
} as const;

export const ov = data.overview["28d"];

/* ------------------------------------------------------------------ */
/* Formatting helpers                                                  */
/* ------------------------------------------------------------------ */

const nf = new Intl.NumberFormat("ko-KR");

export const fmtInt = (n: number | null | undefined) =>
  n === null || n === undefined ? "—" : nf.format(Math.round(n));

export const fmtDec = (n: number | null | undefined, digits = 1) =>
  n === null || n === undefined
    ? "—"
    : n.toLocaleString("ko-KR", { minimumFractionDigits: digits, maximumFractionDigits: digits });

export const fmtPct = (n: number | null | undefined, digits = 1) =>
  n === null || n === undefined ? "—" : `${fmtDec(n, digits)}%`;

export const fmtCompact = (n: number | null | undefined) => {
  if (n === null || n === undefined) return "—";
  if (n >= 100_000_000) return `${fmtDec(n / 100_000_000, 1)}억`;
  if (n >= 10_000) return `${fmtDec(n / 10_000, n >= 100_000 ? 0 : 1)}만`;
  if (n >= 1_000) return `${fmtDec(n / 1_000, 1)}천`;
  return nf.format(n);
};

export const fmtDate = (iso: string) => {
  const [, m, d] = iso.split("-");
  return `${Number(m)}/${Number(d)}`;
};

export const fmtDateFull = (iso: string) => {
  const [y, m, d] = iso.split("-");
  return `${y}.${m}.${d}`;
};

/** "0:00:17" -> "0:17" */
export const fmtDuration = (clock: string | null | undefined) => {
  if (!clock) return "—";
  const parts = clock.split(":");
  if (parts.length === 3) return `${Number(parts[0])}:${parts[1].padStart(2, "0")}`;
  return clock;
};

export const fmtSec = (sec: number | null | undefined) => (sec === null || sec === undefined ? "—" : `${sec}초`);

/* ------------------------------------------------------------------ */
/* Derived aggregates                                                  */
/* ------------------------------------------------------------------ */

export const sum = (xs: (number | null | undefined)[]) => xs.reduce<number>((a, b) => a + (b ?? 0), 0);

export const totals = {
  views28: sum(data.videos.map((v) => v.views_28d)),
  viewsLifetime: sum(data.videos.map((v) => v.views_lifetime)),
  likes: sum(data.videos.map((v) => v.likes_28d)),
  comments: sum(data.videos.map((v) => v.comments)),
  watchHours: sum(data.videos.map((v) => v.watch_hours_28d)),
  impressions: sum(data.videos.map((v) => v.thumbnail_impressions_28d)),
  videos: data.videos.length,
  publicVideos: data.videos.filter((v) => v.visibility === "공개").length,
  privateVideos: data.videos.filter((v) => v.visibility !== "공개").length,
};

export const goalProgress = {
  views: (ov.views / GOALS.views) * 100,
  subscribers: (data.channel.subscribers_total / GOALS.subscribers) * 100,
};

/** 일별 조회수 — 최고/최저/최근 7일 합계 */
export const daily = data.overview.daily_views;
/** 내보내기 기준 28일 창 (일별 데이터의 첫날 ~ 마지막 날) */
export const periodRange = {
  start: daily[0].date,
  end: daily[daily.length - 1].date,
};
export const dailyStats = {
  best: daily.reduce((a, b) => (b.views > a.views ? b : a), daily[0]),
  worst: daily.reduce((a, b) => (b.views < a.views ? b : a), daily[0]),
  avg: data.overview.daily_views_sum / daily.length,
  last7: sum(daily.slice(-7).map((d) => d.views)),
  prev7: sum(daily.slice(-14, -7).map((d) => d.views)),
  max: Math.max(...daily.map((d) => d.views)),
};

/* 영상 길이 구간 분석 ------------------------------------------------ */

export type LengthBucket = {
  key: string;
  label: string;
  range: string;
  videos: number;
  totalViews: number;
  avgViews: number;
  medianViews: number;
  totalLikes: number;
  avgCtr: number | null;
  watchHours: number;
  avgDurationPct: number | null;
  color: string;
};

const median = (xs: number[]) => {
  if (!xs.length) return 0;
  const s = [...xs].sort((a, b) => a - b);
  const mid = Math.floor(s.length / 2);
  return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
};

const buildBucket = (
  key: string,
  label: string,
  range: string,
  color: string,
  match: (sec: number | null) => boolean,
): LengthBucket => {
  const rows = data.videos.filter((v) => match(v.duration_sec));
  const views = rows.map((v) => v.views_28d).filter((n): n is number => n !== null);
  const ctrs = rows.map((v) => v.ctr_pct_28d).filter((n): n is number => n !== null);
  return {
    key,
    label,
    range,
    videos: rows.length,
    totalViews: sum(views),
    avgViews: views.length ? sum(views) / views.length : 0,
    medianViews: median(views),
    totalLikes: sum(rows.map((v) => v.likes_28d)),
    avgCtr: ctrs.length ? sum(ctrs) / ctrs.length : null,
    watchHours: sum(rows.map((v) => v.watch_hours_28d)),
    avgDurationPct: null,
    color,
  };
};

export const lengthBuckets: LengthBucket[] = [
  buildBucket("short", "짧은 편", "22–26초", "#ff3d81", (s) => s !== null && s >= 22 && s <= 26),
  buildBucket("long", "긴 편", "40–49초", "#8b5cf6", (s) => s !== null && s >= 40 && s <= 49),
];

export const lengthBucketMaxViews = Math.max(...lengthBuckets.map((b) => b.avgViews));

/* 참여도 ------------------------------------------------------------- */

export const engagement = data.shorts_analytics.viewer_engagement_28d.swiped_away_kept_watching;

/* 트래픽 소스 -------------------------------------------------------- */

export const traffic = [...data.shorts_analytics.traffic_sources_28d].sort((a, b) => b.views - a.views);
export const trafficTotalViews = sum(traffic.map((t) => t.views));
export const trafficMain = traffic.slice(0, 5);
export const trafficRest = traffic.slice(5);

/* 시청자층 ----------------------------------------------------------- */

const countryNamesKo: Record<string, string> = {
  KR: "대한민국",
  US: "미국",
  ID: "인도네시아",
  JP: "일본",
  PH: "필리핀",
  IN: "인도",
  MY: "말레이시아",
  CA: "캐나다",
  GB: "영국",
  DE: "독일",
  MX: "멕시코",
  AU: "호주",
  SG: "싱가포르",
  VN: "베트남",
  BR: "브라질",
  TH: "태국",
  FR: "프랑스",
  ZA: "남아프리카공화국",
  NL: "네덜란드",
  SE: "스웨덴",
  LK: "스리랑카",
  ES: "스페인",
  HK: "홍콩",
  TW: "대만",
  PK: "파키스탄",
  AE: "아랍에미리트",
  FI: "핀란드",
  RU: "러시아",
  BD: "방글라데시",
  IT: "이탈리아",
  PL: "폴란드",
  DK: "덴마크",
  CH: "스위스",
  KE: "케냐",
};

const flags: Record<string, string> = {
  KR: "🇰🇷",
  US: "🇺🇸",
  ID: "🇮🇩",
  JP: "🇯🇵",
  PH: "🇵🇭",
  IN: "🇮🇳",
  MY: "🇲🇾",
  CA: "🇨🇦",
  GB: "🇬🇧",
  DE: "🇩🇪",
  MX: "🇲🇽",
  AU: "🇦🇺",
  SG: "🇸🇬",
  VN: "🇻🇳",
  BR: "🇧🇷",
  TH: "🇹🇭",
  FR: "🇫🇷",
  ZA: "🇿🇦",
  NL: "🇳🇱",
  SE: "🇸🇪",
};

export const countries = data.audience.countries_28d
  .filter((c) => c.views > 0)
  .map((c) => ({
    ...c,
    name: countryNamesKo[c.country] ?? c.country,
    flag: flags[c.country] ?? "🌐",
    share: (c.views / ov.views) * 100,
  }))
  .sort((a, b) => b.views - a.views);

export const topCountries = countries.slice(0, 5);
export const otherCountries = countries.slice(5);
export const otherCountriesViews = sum(otherCountries.map((c) => c.views));
export const otherCountriesShare = (otherCountriesViews / ov.views) * 100;

export const gender = data.audience.gender_28d;
export const ageGroups = [...data.audience.age_28d].sort((a, b) => b.views_share_pct - a.views_share_pct);
export const devices = [...data.audience.device_views_28d].sort((a, b) => b.views - a.views);
export const deviceMax = Math.max(...devices.map((d) => d.views));

export const newVsReturning = data.audience.new_vs_returning_views_28d;

/* 영상 분류 ---------------------------------------------------------- */

export type RowFlag = { key: "top" | "zero" | "lowctr" | "private" | "new"; label: string; tone: "good" | "warn" | "bad" | "muted" };

export const topVideoIds = new Set(
  [...data.videos]
    .filter((v) => (v.views_28d ?? 0) > 0)
    .sort((a, b) => (b.views_28d ?? 0) - (a.views_28d ?? 0))
    .slice(0, 5)
    .map((v) => v.video_id),
);

export const rowFlags = (v: Video): RowFlag[] => {
  const out: RowFlag[] = [];
  if (topVideoIds.has(v.video_id)) out.push({ key: "top", label: "상위 성과", tone: "good" });
  if (v.visibility !== "공개") out.push({ key: "private", label: "비공개", tone: "muted" });
  if (v.views_28d === 0) out.push({ key: "zero", label: "조회수 0", tone: "bad" });
  if (v.ctr_pct_28d !== null && v.ctr_pct_28d < 0.5 && (v.thumbnail_impressions_28d ?? 0) >= 1000)
    out.push({ key: "lowctr", label: "CTR 저조", tone: "warn" });
  if (v.views_28d === null && (v.views_lifetime ?? 0) > 0)
    out.push({ key: "new", label: "집계 전", tone: "muted" });
  return out;
};

export const flagged = {
  top: data.videos.filter((v) => topVideoIds.has(v.video_id)),
  zero: data.videos.filter((v) => v.views_28d === 0),
  lowCtr: data.videos.filter(
    (v) => v.ctr_pct_28d !== null && v.ctr_pct_28d < 0.5 && (v.thumbnail_impressions_28d ?? 0) >= 1000,
  ),
  private: data.videos.filter((v) => v.visibility !== "공개"),
  newPending: data.videos.filter((v) => v.views_28d === null && (v.views_lifetime ?? 0) > 0),
};

export const highCtr = [...data.videos]
  .filter((v) => (v.thumbnail_impressions_28d ?? 0) >= 100 && v.ctr_pct_28d !== null)
  .sort((a, b) => (b.ctr_pct_28d ?? 0) - (a.ctr_pct_28d ?? 0))
  .slice(0, 3);

export const privateVideo = flagged.private[0];
