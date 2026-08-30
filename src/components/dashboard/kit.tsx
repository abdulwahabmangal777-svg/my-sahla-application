import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { TrendingDown, TrendingUp } from 'lucide-react';

export function Kpi({
  label, value, delta, up, icon: Icon, featured, accent, danger,
}: {
  label: string; value: ReactNode; delta?: string; up?: boolean;
  icon: React.ElementType; featured?: boolean; accent?: boolean; danger?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
      className={`rounded-2xl border p-5 ${
        featured ? 'border-transparent bg-ink text-sand'
          : danger ? 'border-red-200 bg-red-50'
            : accent ? 'border-accent/40 bg-accent/10'
              : 'border-line bg-white'
      }`}
    >
      <div className="flex items-center justify-between">
        <p className={`text-xs ${featured ? 'text-sand/60' : 'text-muted'}`}>{label}</p>
        <Icon className={`h-4 w-4 ${featured ? 'text-accent' : danger ? 'text-red-500' : accent ? 'text-accent' : 'text-brand'}`} />
      </div>
      <p className={`mt-2.5 font-display text-2xl font-bold ${featured ? 'text-sand' : danger ? 'text-red-600' : 'text-ink'}`}>{value}</p>
      {delta && (
        <p className={`mt-1.5 flex items-center gap-1 text-[11px] ${up === undefined ? 'text-muted' : up ? (featured ? 'text-brand-300' : 'text-brand') : 'text-red-500'}`}>
          {up === undefined ? null : up ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}{delta}
        </p>
      )}
    </motion.div>
  );
}

export function Panel({
  title, hint, action, children, className = '',
}: { title?: string; hint?: string; action?: ReactNode; children: ReactNode; className?: string }) {
  // `min-w-0` is essential: grid/flex children default to min-width:auto, which
  // lets wide tables and <pre> blocks stretch the whole page horizontally.
  return (
    <div className={`min-w-0 rounded-2xl border border-line bg-white p-5 ${className}`}>
      {(title || action) && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-ink">{title}</h3>
          {action ?? (hint && <span className="rounded-md bg-sand-2 px-2 py-0.5 text-[10px] text-muted">{hint}</span>)}
        </div>
      )}
      {children}
    </div>
  );
}

export function DataTable({ head, rows, min = 520 }: { head: string[]; rows: ReactNode[][]; min?: number }) {
  return (
    <div className="w-full max-w-full overflow-x-auto">
      <table className="w-full text-[13px]" style={{ minWidth: min }}>
        <thead>
          <tr className="border-b border-line text-right text-[11px] text-muted">
            {head.map((h) => <th key={h} className="px-3 py-2.5 font-semibold whitespace-nowrap">{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b border-line/60 transition last:border-0 hover:bg-sand/60">
              {r.map((c, j) => <td key={j} className="px-3 py-3 text-foreground/85">{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export type Tone = 'brand' | 'accent' | 'red' | 'muted' | 'ink';

export function Pill({ children, tone = 'brand' }: { children: ReactNode; tone?: Tone }) {
  const map: Record<Tone, string> = {
    brand: 'bg-brand/10 text-brand',
    accent: 'bg-accent/20 text-accent',
    red: 'bg-red-100 text-red-600',
    muted: 'bg-sand-2 text-muted',
    ink: 'bg-ink text-accent-200',
  };
  return <span className={`inline-block whitespace-nowrap rounded-lg px-2 py-1 text-[11px] font-semibold ${map[tone]}`}>{children}</span>;
}

export function Tabs<T extends string>({
  tabs, value, onChange,
}: { tabs: { id: T; label: string; badge?: number }[]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="flex flex-wrap gap-1.5 rounded-2xl border border-line bg-white p-1.5">
      {tabs.map((t) => (
        <button
          key={t.id}
          onClick={() => onChange(t.id)}
          className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-[12.5px] font-semibold transition ${
            value === t.id ? 'bg-brand text-sand' : 'text-foreground/70 hover:bg-sand'
          }`}
        >
          {t.label}
          {t.badge != null && (
            <span className={`rounded-md px-1.5 py-0.5 text-[9px] ${value === t.id ? 'bg-white/15 text-accent-200' : 'bg-sand-2 text-muted'}`}>
              {t.badge.toLocaleString('ar-EG')}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}

export function Bars({ data, max, gold }: { data: { label: string; value: number }[]; max?: number; gold?: number }) {
  const top = max ?? Math.max(...data.map((d) => d.value));
  return (
    <div className="mt-5 flex h-40 items-end justify-between gap-2.5">
      {data.map((d, i) => (
        <div key={d.label} className="flex flex-1 flex-col items-center gap-2">
          <motion.div
            initial={{ height: 0 }} animate={{ height: `${(d.value / top) * 100}%` }}
            transition={{ delay: i * 0.05, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className={`w-full rounded-t-lg ${i === (gold ?? data.length - 1) ? 'bg-accent' : 'bg-brand/70'}`}
          />
          <span className="text-[10px] whitespace-nowrap text-muted">{d.label}</span>
        </div>
      ))}
    </div>
  );
}

export function ProgressRow({ label, right, value, tone = 'brand' }: { label: string; right: string; value: number; tone?: 'brand' | 'accent' | 'red' }) {
  const bar = { brand: 'bg-brand', accent: 'bg-accent', red: 'bg-red-500' }[tone];
  return (
    <div>
      <div className="flex items-center justify-between text-[12.5px]">
        <span className="font-medium text-ink">{label}</span>
        <span className="text-muted">{right}</span>
      </div>
      <div className="mt-1.5 h-1.5 w-full rounded-full bg-sand-2">
        <motion.div initial={{ width: 0 }} animate={{ width: `${Math.min(100, value)}%` }} transition={{ duration: 0.6 }} className={`h-full rounded-full ${bar}`} />
      </div>
    </div>
  );
}

export function ModuleHead({
  icon: Icon, title, en, children,
}: { icon?: React.ElementType; title: string; en?: string; children?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div className="flex items-center gap-4">
        {Icon && <span className="grid h-12 w-12 place-items-center rounded-2xl bg-ink text-accent-200"><Icon className="h-5 w-5" /></span>}
        <div>
          <h1 className="font-display text-2xl font-semibold text-ink">{title}</h1>
          {en && <p className="text-xs text-muted" dir="ltr">{en}</p>}
        </div>
      </div>
      {children && <div className="flex flex-wrap gap-2">{children}</div>}
    </div>
  );
}

export function ActionBtn({ label, icon: Icon, onClick, variant = 'solid' }: { label: string; icon?: React.ElementType; onClick?: () => void; variant?: 'solid' | 'ghost' }) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-[13px] font-semibold transition ${
        variant === 'solid' ? 'bg-brand text-sand hover:bg-brand-600' : 'border border-line bg-white text-brand hover:border-accent'
      }`}
    >
      {Icon && <Icon className="h-4 w-4" />} {label}
    </button>
  );
}
