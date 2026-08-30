import { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Check } from 'lucide-react';
import { ACTIONS, type ActionId, type ActionResult } from '../../lib/quickActions';

export default function QuickActionModal({
  action, onClose, onSubmit,
}: {
  action: ActionId;
  onClose: () => void;
  onSubmit: (r: ActionResult) => void;
}) {
  const cfg = ACTIONS[action];
  const [vals, setVals] = useState<Record<string, string>>(
    Object.fromEntries(cfg.fields.map((f) => [f.key, f.type === 'select' ? (f.options?.[0] ?? '') : ''])),
  );
  const [err, setErr] = useState<Record<string, boolean>>({});

  const submit = () => {
    const e: Record<string, boolean> = {};
    cfg.fields.forEach((f) => { if (f.required && !vals[f.key]?.trim()) e[f.key] = true; });
    setErr(e);
    if (Object.keys(e).length) return;
    onSubmit(cfg.build(vals));
  };

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-[70] grid place-items-center bg-ink/70 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="presentation"
    >
      <motion.div
        initial={{ scale: 0.95, y: 18 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={cfg.title}
        className="w-full max-w-lg overflow-hidden rounded-3xl border border-line bg-sand"
      >
        <div className="flex items-start justify-between gap-4 border-b border-line px-6 py-5">
          <div>
            <h3 className="font-display text-lg font-semibold text-ink">{cfg.title}</h3>
            <p className="mt-1 text-xs leading-6 text-muted">{cfg.sub}</p>
          </div>
          <button onClick={onClose} className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-muted hover:bg-sand-2" aria-label="إغلاق">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="grid gap-4 px-6 py-6 sm:grid-cols-2">
          {cfg.fields.map((f) => (
            <div key={f.key} className={f.type === 'text' && f.key === 'note' ? 'sm:col-span-2' : ''}>
              <label htmlFor={`qa-${f.key}`} className="mb-1.5 block text-xs font-semibold text-foreground/70">{f.label}</label>
              {f.type === 'select' ? (
                <select
                  id={`qa-${f.key}`}
                  value={vals[f.key]}
                  onChange={(e) => setVals({ ...vals, [f.key]: e.target.value })}
                  className="w-full rounded-xl border border-line bg-white px-3.5 py-3 text-sm outline-none focus:border-accent"
                >
                  {f.options?.map((o) => <option key={o}>{o}</option>)}
                </select>
              ) : (
                <input
                  id={`qa-${f.key}`}
                  value={vals[f.key]}
                  inputMode={f.type === 'number' ? 'numeric' : 'text'}
                  onChange={(e) => setVals({ ...vals, [f.key]: e.target.value })}
                  onKeyDown={(e) => { if (e.key === 'Enter') submit(); }}
                  placeholder={f.placeholder}
                  aria-invalid={!!err[f.key]}
                  className={`w-full rounded-xl border bg-white px-3.5 py-3 text-sm outline-none transition focus:border-accent ${err[f.key] ? 'border-red-400' : 'border-line'}`}
                />
              )}
              {err[f.key] && <p className="mt-1 text-[11px] text-red-500">هذا الحقل مطلوب</p>}
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-line bg-white/60 px-6 py-4">
          <button onClick={onClose} className="rounded-xl px-4 py-2.5 text-sm font-semibold text-muted">إلغاء</button>
          <button onClick={submit} className="inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-sand transition hover:bg-brand-600">
            <Check className="h-4 w-4" /> {cfg.submit}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
