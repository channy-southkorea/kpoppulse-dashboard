import type { ReactNode } from "react";

export function Card({
  children,
  className = "",
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "article" | "aside";
}) {
  return (
    <Tag
      className={`relative overflow-hidden rounded-2xl border border-white/[0.07] bg-ink-850/70 card-sheen shadow-[0_1px_0_0_rgba(255,255,255,0.04)_inset,0_20px_50px_-30px_rgba(0,0,0,0.9)] backdrop-blur-sm ${className}`}
    >
      {children}
    </Tag>
  );
}

export function SectionHeading({
  index,
  title,
  desc,
  right,
}: {
  index: string;
  title: string;
  desc?: string;
  right?: ReactNode;
}) {
  return (
    <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div className="flex items-start gap-3">
        <span className="mt-0.5 inline-flex h-7 min-w-7 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] px-1.5 font-mono text-[11px] font-semibold text-pulse-pink">
          {index}
        </span>
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-white sm:text-xl">{title}</h2>
          {desc ? <p className="mt-1 text-[13px] leading-relaxed text-white/45">{desc}</p> : null}
        </div>
      </div>
      {right ? <div className="shrink-0">{right}</div> : null}
    </div>
  );
}

type Tone = "muted" | "good" | "warn" | "bad" | "brand" | "violet";

const toneClass: Record<Tone, string> = {
  muted: "border-white/10 bg-white/[0.05] text-white/60",
  good: "border-emerald-400/25 bg-emerald-400/10 text-emerald-300",
  warn: "border-amber-400/25 bg-amber-400/10 text-amber-300",
  bad: "border-rose-400/25 bg-rose-400/10 text-rose-300",
  brand: "border-pulse-pink/30 bg-pulse-pink/10 text-pulse-rose",
  violet: "border-violet-400/25 bg-violet-400/10 text-violet-300",
};

export function Pill({
  children,
  tone = "muted",
  className = "",
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full border px-2 py-0.5 text-[11px] font-medium leading-4 ${toneClass[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

export function MetricRow({
  label,
  value,
  sub,
  accent,
}: {
  label: string;
  value: ReactNode;
  sub?: ReactNode;
  accent?: string;
}) {
  return (
    <div className="flex items-baseline justify-between gap-3 border-b border-white/[0.06] py-2 last:border-0">
      <dt className="text-[12.5px] text-white/50">{label}</dt>
      <dd className="num text-right text-[13.5px] font-semibold text-white/90">
        {value}
        {sub ? <span className="ml-1.5 text-[11px] font-normal text-white/35">{sub}</span> : null}
        {accent ? <span className="ml-1.5 text-[11px] font-normal" style={{ color: accent }} /> : null}
      </dd>
    </div>
  );
}

export function BarRow({
  label,
  pct,
  value,
  sub,
  color = "#ff3d81",
  max = 100,
  leading,
}: {
  label: ReactNode;
  pct: number;
  value?: ReactNode;
  sub?: ReactNode;
  color?: string;
  max?: number;
  leading?: ReactNode;
}) {
  const width = max > 0 ? Math.max(0.6, Math.min(100, (pct / max) * 100)) : 0;
  return (
    <div className="group">
      <div className="mb-1 flex items-baseline justify-between gap-2">
        <div className="flex min-w-0 items-center gap-1.5 text-[12.5px] text-white/70">
          {leading}
          <span className="truncate">{label}</span>
        </div>
        <div className="num shrink-0 text-[12.5px] font-semibold text-white/85">
          {value}
          {sub ? <span className="ml-1 text-[11px] font-normal text-white/35">{sub}</span> : null}
        </div>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
        <div
          className="h-full rounded-full transition-[width] duration-700"
          style={{
            width: `${width}%`,
            background: `linear-gradient(90deg, ${color}55, ${color})`,
            boxShadow: `0 0 12px ${color}55`,
          }}
        />
      </div>
    </div>
  );
}

export function Ring({
  segments,
  size = 168,
  thickness = 16,
  children,
  trackColor = "rgba(255,255,255,0.07)",
}: {
  segments: { value: number; color: string; label?: string }[];
  size?: number;
  thickness?: number;
  children?: ReactNode;
  trackColor?: string;
}) {
  const r = 50 - thickness / 2;
  const c = 2 * Math.PI * r;
  const total = segments.reduce((a, s) => a + s.value, 0) || 1;
  let acc = 0;

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden="true">
        <circle cx="50" cy="50" r={r} fill="none" stroke={trackColor} strokeWidth={thickness} />
        {segments.map((s, i) => {
          const len = (s.value / total) * c;
          const dash = `${len} ${c - len}`;
          const offset = -acc;
          acc += len;
          return (
            <circle
              key={i}
              cx="50"
              cy="50"
              r={r}
              fill="none"
              stroke={s.color}
              strokeWidth={thickness}
              strokeDasharray={dash}
              strokeDashoffset={offset}
              strokeLinecap="butt"
              style={{ filter: `drop-shadow(0 0 6px ${s.color}44)` }}
            />
          );
        })}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">{children}</div>
    </div>
  );
}

export function Sparkline({
  values,
  color = "#ff3d81",
  height = 34,
  className = "",
}: {
  values: number[];
  color?: string;
  height?: number;
  className?: string;
}) {
  const w = 120;
  const max = Math.max(...values, 1);
  const min = Math.min(...values, 0);
  const span = max - min || 1;
  const pts = values.map((v, i) => {
    const x = (i / Math.max(1, values.length - 1)) * w;
    const y = height - ((v - min) / span) * (height - 4) - 2;
    return `${x.toFixed(2)},${y.toFixed(2)}`;
  });
  const id = `sp-${color.replace("#", "")}`;
  return (
    <svg
      viewBox={`0 0 ${w} ${height}`}
      className={className}
      style={{ height }}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.35" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={`0,${height} ${pts.join(" ")} ${w},${height}`} fill={`url(#${id})`} />
      <polyline points={pts.join(" ")} fill="none" stroke={color} strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

export function Divider({ className = "" }: { className?: string }) {
  return <div className={`h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent ${className}`} />;
}
