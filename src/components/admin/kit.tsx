import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { TrendingDown, TrendingUp } from 'lucide-react';
import { TONE_BAR, TONE_CHIP, TONE_TEXT, type AdmTone } from '../../lib/admin/tokens';

export function AdmChip({ children, tone = 'muted' }: { children: ReactNode; tone?: AdmTone }) {
  return (
    <span className={`inline-block whitespace-nowrap rounded-md border px-2 py-0.5 text-[10.5px] font-semibold ${TONE_CHIP[tone]}`}>
      {children}
    </span>
  );
}

export function AdmPanel({
  title, hint, action, children, className = '',
}: { title?: string; hint?: ReactNode; action?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={`min-w-0 rounded-xl border border-adm-line bg-adm-panel ${className}`}>
      {(title || action) && (
        <header className="flex flex-wrap items-center justify-between gap-2 border-b border-adm-line px-4 py-3">
          <h3 className="text-[13px] font-semibold text-adm-text">{title}</h3>
          {action ?? (hint && <span className="adm-mono text-[10px] text-adm-muted">{hint}</span>)}
        </header>
      )}
      <div className="p-4">{children}</div>
    </section>
  );
}

export function AdmKpi({
  label, value, sub, delta, up, icon: Icon, tone = 'cyan',
}: {
  label: string; value: ReactNode; sub?: string; delta?: string;
  up?: boolean; icon: React.ElementType; tone?: AdmTone;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
      className="min-w-0 rounded-xl border border-adm-line bg-adm-panel p-4"
    >
      <div className="flex items-center justify-between gap-2">
        <p className="truncate text-[11px] text-adm-muted">{label}</p>
        <Icon className={`h-3.5 w-3.5 shrink-0 ${TONE_TEXT[tone]}`} />
      </div>
      <p className="adm-mono mt-2 truncate text-[22px] font-bold text-adm-text">{value}</p>
      <div className="mt-1 flex items-center gap-2">
        {delta && (
          <span className={`flex items-center gap-1 text-[10.5px] ${up === false ? 'text-adm-red' : 'text-adm-green'}`}>
            {up === false ? <TrendingDown className="h-3 w-3" /> : <TrendingUp className="h-3 w-3" />}{delta}
          </span>
        )}
        {sub && <span className="truncate text-[10.5px] text-adm-muted">{sub}</span>}
      </div>
    </motion.div>
  );
}

export function AdmTable({ head, rows, min = 640 }: { head: string[]; rows: ReactNode[][]; min?: number }) {
  return (
    <div className="w-full max-w-full overflow-x-auto">
      <table className="w-full text-[12.5px]" style={{ minWidth: min }}>
        <thead>
          <tr className="border-b border-adm-line text-right text-[10.5px] text-adm-muted">
            {head.map((h) => <th key={h} className="px-3 py-2.5 font-semibold whitespace-nowrap">{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b border-adm-line/60 transition last:border-0 hover:bg-white/[0.03]">
              {r.map((c, j) => <td key={j} className="px-3 py-2.5 text-adm-text/85">{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
      {rows.length === 0 && (
        <p className="py-10 text-center text-[12px] text-adm-muted">لا توجد نتائج مطابقة.</p>
      )}
    </div>
  );
}

export function AdmTabs<T extends string>({
  tabs, value, onChange,
}: { tabs: { id: T; label: string; badge?: number }[]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="flex flex-wrap gap-1 rounded-xl border border-adm-line bg-adm-panel p-1">
      {tabs.map((t) => (
        <button
          key={t.id}
          onClick={() => onChange(t.id)}
          className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[12px] font-semibold transition ${
            value === t.id ? 'bg-adm-cyan text-adm-bg' : 'text-adm-muted hover:bg-white/5 hover:text-adm-text'
          }`}
        >
          {t.label}
          {t.badge != null && (
            <span className={`adm-mono rounded px-1 text-[9px] ${value === t.id ? 'bg-adm-bg/25 text-adm-bg' : 'bg-white/8 text-adm-muted'}`}>
              {t.badge.toLocaleString('ar-EG')}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}

export function AdmBars({ data, tone = 'cyan', unit }: { data: { label: string; value: number }[]; tone?: AdmTone; unit?: string }) {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <div className="mt-4 flex h-36 items-end justify-between gap-2">
      {data.map((d, i) => (
        <div key={d.label} className="flex min-w-0 flex-1 flex-col items-center gap-1.5">
          <span className="adm-mono text-[9px] text-adm-muted">
            {unit === 'k' ? `${Math.round(d.value / 100) / 10}ك` : d.value.toLocaleString('ar-EG')}
          </span>
          <motion.div
            initial={{ height: 0 }} animate={{ height: `${(d.value / max) * 100}%` }}
            transition={{ delay: i * 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className={`w-full rounded-t ${i === data.length - 1 ? TONE_BAR[tone] : 'bg-white/12'}`}
          />
          <span className="w-full truncate text-center text-[9px] text-adm-muted">{d.label}</span>
        </div>
      ))}
    </div>
  );
}

export function AdmMeter({ label, right, pct, tone = 'cyan' }: { label: string; right: string; pct: number; tone?: AdmTone }) {
  return (
    <div className="min-w-0">
      <div className="flex items-center justify-between gap-2 text-[11.5px]">
        <span className="truncate text-adm-text">{label}</span>
        <span className="adm-mono shrink-0 text-adm-muted">{right}</span>
      </div>
      <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/6">
        <motion.div
          initial={{ width: 0 }} animate={{ width: `${Math.min(100, pct)}%` }}
          transition={{ duration: 0.6 }} className={`h-full rounded-full ${TONE_BAR[tone]}`}
        />
      </div>
    </div>
  );
}

export function AdmHead({ title, en, children }: { title: string; en?: string; children?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div className="min-w-0">
        <h1 className="font-display text-xl font-semibold text-adm-text sm:text-2xl">{title}</h1>
        {en && <p className="adm-mono mt-0.5 text-[10.5px] text-adm-muted" dir="ltr">{en}</p>}
      </div>
      {children && <div className="flex flex-wrap gap-2">{children}</div>}
    </div>
  );
}

export function AdmBtn({
  label, icon: Icon, onClick, tone = 'cyan', ghost,
}: { label: string; icon?: React.ElementType; onClick?: () => void; tone?: AdmTone; ghost?: boolean }) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-[12px] font-semibold transition ${
        ghost
          ? 'border border-adm-line text-adm-muted hover:border-adm-cyan/50 hover:text-adm-text'
          : `${TONE_BAR[tone]} text-adm-bg hover:opacity-90`
      }`}
    >
      {Icon && <Icon className="h-3.5 w-3.5" />} {label}
    </button>
  );
}

export function StatusDot({ tone, pulse }: { tone: AdmTone; pulse?: boolean }) {
  return <span className={`inline-block h-1.5 w-1.5 rounded-full ${TONE_BAR[tone]} ${pulse ? 'blip' : ''}`} />;
}

