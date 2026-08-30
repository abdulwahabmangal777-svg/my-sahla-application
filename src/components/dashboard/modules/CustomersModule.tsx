import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Users, Search, Phone, Mail, MapPin, ShoppingBag, Wallet, CalendarClock,
  Receipt, StickyNote, Star, UserPlus, X, ChevronLeft, LifeBuoy, FileText, Gift, Plus,
} from 'lucide-react';
import { ActionBtn, DataTable, Kpi, ModuleHead, Panel, Pill } from '../kit';
import { CRM, TIER_TONE, type TimelineKind } from '../../../lib/crm';
import { ar, money } from '../../../lib/store';

const KIND_META: Record<TimelineKind, { icon: React.ElementType; tone: string; ring: string }> = {
  order: { icon: ShoppingBag, tone: 'text-brand', ring: 'border-brand/40 bg-brand/10' },
  payment: { icon: Wallet, tone: 'text-brand-300', ring: 'border-brand-300/50 bg-brand-300/15' },
  support: { icon: LifeBuoy, tone: 'text-accent', ring: 'border-accent/50 bg-accent/15' },
  invoice: { icon: FileText, tone: 'text-muted', ring: 'border-line bg-sand-2' },
  note: { icon: StickyNote, tone: 'text-muted', ring: 'border-line bg-sand-2' },
  loyalty: { icon: Gift, tone: 'text-accent', ring: 'border-accent/50 bg-accent/15' },
};

export default function CustomersModule({ onAdd }: { onAdd: () => void }) {
  const [q, setQ] = useState('');
  const [openId, setOpenId] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState('');
  const [extraNotes, setExtraNotes] = useState<Record<string, { at: string; by: string; text: string }[]>>({});

  const list = useMemo(
    () => CRM.filter((c) => !q || c.name.includes(q) || c.phone.includes(q) || c.email.includes(q) || c.tags.some((t) => t.includes(q))),
    [q],
  );
  const open = CRM.find((c) => c.id === openId) ?? null;

  const totals = {
    count: CRM.length,
    spending: CRM.reduce((s, c) => s + c.totalSpending, 0),
    outstanding: CRM.reduce((s, c) => s + c.outstanding, 0),
    points: CRM.reduce((s, c) => s + c.loyaltyPoints, 0),
  };

  const addNote = (id: string) => {
    if (!noteDraft.trim()) return;
    setExtraNotes((n) => ({ ...n, [id]: [{ at: 'اليوم', by: 'أنت', text: noteDraft.trim() }, ...(n[id] ?? [])] }));
    setNoteDraft('');
  };

  return (
    <div>
      <ModuleHead icon={Users} title="العملاء — CRM" en="Customer Relationship Management">
        <ActionBtn label="إضافة عميل" icon={UserPlus} onClick={onAdd} />
      </ModuleHead>

      <div className="mt-6 grid gap-3 sm:grid-cols-4">
        <Kpi label="إجمالي العملاء" value={ar(486)} delta="١٢+ هذا الأسبوع" up icon={Users} />
        <Kpi label="إجمالي الإنفاق" value={money(totals.spending)} delta="أعلى ٥ عملاء" up icon={ShoppingBag} featured />
        <Kpi label="الرصيد المستحق" value={money(totals.outstanding)} delta="٢ عملاء متأخرون" icon={Wallet} accent />
        <Kpi label="نقاط الولاء" value={ar(totals.points)} delta="قابلة للاستبدال" up icon={Star} />
      </div>

      <div className="mt-4 flex items-center gap-2 rounded-2xl border border-line bg-white px-4 py-3">
        <Search className="h-4 w-4 text-muted" />
        <input
          value={q} onChange={(e) => setQ(e.target.value)}
          placeholder="ابحث بالاسم، الجوال، البريد أو الوسم..."
          className="w-full bg-transparent text-[13px] outline-none placeholder:text-muted/60"
        />
        <span className="text-[11px] text-muted">{ar(list.length)} ملف</span>
      </div>

      <div className="mt-4">
        <Panel title="ملفات العملاء" hint="اضغط لفتح الملف الكامل">
          <div className="mt-3">
            <DataTable
              min={860}
              head={['الاسم', 'الجوال', 'البريد', 'الطلبات', 'إجمالي الإنفاق', 'آخر طلب', 'الرصيد', 'النقاط', '']}
              rows={list.map((c) => [
                <button onClick={() => setOpenId(c.id)} className="text-right">
                  <span className="block font-semibold text-ink hover:text-accent">{c.name}</span>
                  <span className={`mt-1 inline-block rounded-md px-1.5 py-0.5 text-[10px] font-semibold ${TIER_TONE[c.tier]}`}>{c.tier}</span>
                </button>,
                <span dir="ltr" className="text-muted">{c.phone}</span>,
                <span dir="ltr" className="text-muted">{c.email}</span>,
                ar(c.orders),
                money(c.totalSpending),
                <span className="text-muted">{c.lastOrder}</span>,
                c.outstanding ? <span className="font-semibold text-red-500">{money(c.outstanding)}</span> : <Pill tone="brand">مسدد</Pill>,
                <span className="font-semibold text-accent">{ar(c.loyaltyPoints)}</span>,
                <button onClick={() => setOpenId(c.id)} className="text-muted hover:text-brand"><ChevronLeft className="h-4 w-4" /></button>,
              ])}
            />
          </div>
        </Panel>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setOpenId(null)}
            className="fixed inset-0 z-[70] bg-ink/60 backdrop-blur-sm"
          >
            <motion.aside
              initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 240 }}
              onClick={(e) => e.stopPropagation()}
              className="absolute inset-y-0 left-0 w-full max-w-2xl overflow-y-auto bg-sand"
            >
              <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-line bg-sand/95 px-6 py-5 backdrop-blur">
                <div className="flex items-center gap-4">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand text-lg font-bold text-accent-200">{open.name.slice(0, 1)}</span>
                  <div>
                    <h2 className="font-display text-xl font-semibold text-ink">{open.name}</h2>
                    <div className="mt-1 flex flex-wrap items-center gap-1.5">
                      <span className={`rounded-md px-2 py-0.5 text-[10px] font-semibold ${TIER_TONE[open.tier]}`}>{open.tier}</span>
                      <span className="text-[11px] text-muted" dir="ltr">{open.id}</span>
                      {open.tags.map((t) => <Pill key={t} tone="muted">{t}</Pill>)}
                    </div>
                  </div>
                </div>
                <button onClick={() => setOpenId(null)} className="grid h-9 w-9 shrink-0 place-items-center rounded-xl text-muted hover:bg-sand-2" aria-label="إغلاق">
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="grid gap-4 px-6 py-6">
                <div className="grid gap-3 sm:grid-cols-2">
                  {[
                    { icon: Phone, k: 'الجوال', v: open.phone, ltr: true },
                    { icon: Mail, k: 'البريد الإلكتروني', v: open.email, ltr: true },
                    { icon: MapPin, k: 'العنوان', v: `${open.address} — ${open.city}` },
                    { icon: CalendarClock, k: 'آخر طلب', v: open.lastOrder },
                  ].map((r) => (
                    <div key={r.k} className="flex items-start gap-3 rounded-2xl border border-line bg-white px-4 py-3">
                      <r.icon className="mt-0.5 h-4 w-4 shrink-0 text-muted" />
                      <div>
                        <p className="text-[10px] text-muted">{r.k}</p>
                        <p className="mt-0.5 text-[13px] font-semibold text-ink" dir={r.ltr ? 'ltr' : 'rtl'}>{r.v}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <Mini icon={ShoppingBag} k="الطلبات" v={ar(open.orders)} />
                  <Mini icon={Wallet} k="إجمالي الإنفاق" v={money(open.totalSpending)} />
                  <Mini icon={Receipt} k="الرصيد المستحق" v={open.outstanding ? money(open.outstanding) : 'لا يوجد'} danger={!!open.outstanding} />
                  <Mini icon={Star} k="نقاط الولاء" v={ar(open.loyaltyPoints)} gold />
                </div>

                <Panel title="الخط الزمني للعميل" hint="Customer timeline">
                  <ol className="relative mt-5 mr-3 border-r-2 border-line">
                    {open.timeline.map((e, i) => {
                      const meta = KIND_META[e.kind];
                      return (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
                          className="relative mb-5 pr-6 last:mb-0"
                        >
                          <span className={`absolute -right-[13px] top-0 grid h-6 w-6 place-items-center rounded-full border-2 ${meta.ring}`}>
                            <meta.icon className={`h-3 w-3 ${meta.tone}`} />
                          </span>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-display text-[11px] font-semibold text-accent">{e.date}</span>
                            <span className="text-[13px] font-semibold text-ink">{e.title}</span>
                            {e.amount != null && <Pill tone={e.kind === 'payment' ? 'brand' : 'muted'}>{money(e.amount)}</Pill>}
                          </div>
                          <p className="mt-1 text-[12px] leading-6 text-muted">{e.detail}</p>
                        </motion.li>
                      );
                    })}
                  </ol>
                </Panel>

                <Panel title="الملاحظات" hint="Notes">
                  <div className="mt-4 flex gap-2">
                    <input
                      value={noteDraft}
                      onChange={(e) => setNoteDraft(e.target.value)}
                      onKeyDown={(e) => { if (e.key === 'Enter') addNote(open.id); }}
                      placeholder="أضف ملاحظة عن هذا العميل..."
                      className="w-full rounded-xl border border-line bg-sand px-3.5 py-2.5 text-[13px] outline-none focus:border-accent"
                    />
                    <button onClick={() => addNote(open.id)} className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand text-sand" aria-label="إضافة">
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  <ul className="mt-4 grid gap-2">
                    {[...(extraNotes[open.id] ?? []), ...open.notes].map((n, i) => (
                      <li key={i} className="rounded-xl bg-sand px-4 py-3">
                        <p className="text-[13px] leading-7 text-foreground/85">{n.text}</p>
                        <p className="mt-1 text-[10px] text-muted">{n.by} · {n.at}</p>
                      </li>
                    ))}
                    {!open.notes.length && !(extraNotes[open.id] ?? []).length && (
                      <li className="rounded-xl border border-dashed border-line py-6 text-center text-[12px] text-muted">لا توجد ملاحظات بعد.</li>
                    )}
                  </ul>
                </Panel>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Mini({ icon: Icon, k, v, danger, gold }: { icon: React.ElementType; k: string; v: string; danger?: boolean; gold?: boolean }) {
  return (
    <div className={`rounded-2xl border p-4 ${danger ? 'border-red-200 bg-red-50' : gold ? 'border-accent/40 bg-accent/10' : 'border-line bg-white'}`}>
      <Icon className={`h-4 w-4 ${danger ? 'text-red-500' : gold ? 'text-accent' : 'text-brand'}`} />
      <p className="mt-2 text-[10px] text-muted">{k}</p>
      <p className={`font-display text-base font-bold ${danger ? 'text-red-600' : 'text-ink'}`}>{v}</p>
    </div>
  );
}
