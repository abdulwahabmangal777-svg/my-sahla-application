import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ShieldCheck, Upload, Search, BellRing, FileText, AlertTriangle, CheckCircle2,
  XCircle, CalendarClock, Download, Wallet,
} from 'lucide-react';
import { ActionBtn, DataTable, Kpi, ModuleHead, Panel, Pill } from '../kit';
import {
  COMPLIANCE_DOCS, DOC_CATEGORIES, REMINDER_LADDER, STATUS_META, statusOf, type DocStatus,
} from '../../../lib/compliance';
import { ar, money } from '../../../lib/store';

const FILTERS: { id: DocStatus | 'all'; label: string }[] = [
  { id: 'all', label: 'الكل' },
  { id: 'valid', label: 'سارية' },
  { id: 'expiring', label: 'تقترب من الانتهاء' },
  { id: 'expired', label: 'منتهية' },
];

const ICONS: Record<DocStatus, React.ElementType> = {
  valid: CheckCircle2,
  expiring: AlertTriangle,
  expired: XCircle,
};

export default function DocumentsModule() {
  const [filter, setFilter] = useState<DocStatus | 'all'>('all');
  const [cat, setCat] = useState<string>('الكل');
  const [q, setQ] = useState('');

  const list = useMemo(() => COMPLIANCE_DOCS.filter((d) => {
    const st = statusOf(d.days);
    return (filter === 'all' || st === filter)
      && (cat === 'الكل' || d.category === cat)
      && (!q || d.name.includes(q) || d.ref.includes(q) || d.issuer.includes(q));
  }), [filter, cat, q]);

  const counts = {
    valid: COMPLIANCE_DOCS.filter((d) => statusOf(d.days) === 'valid').length,
    expiring: COMPLIANCE_DOCS.filter((d) => statusOf(d.days) === 'expiring').length,
    expired: COMPLIANCE_DOCS.filter((d) => statusOf(d.days) === 'expired').length,
  };

  const upcoming = COMPLIANCE_DOCS.filter((d) => d.days >= 0 && d.days <= 40).sort((a, b) => a.days - b.days);

  return (
    <div>
      <ModuleHead icon={ShieldCheck} title="الوثائق والامتثال" en="Documents & Compliance">
        <ActionBtn label="رفع وثيقة" icon={Upload} />
      </ModuleHead>

      <div className="mt-6 grid gap-3 sm:grid-cols-4">
        <Kpi label="إجمالي الوثائق" value={ar(COMPLIANCE_DOCS.length)} delta="مخزّنة ومشفّرة" up icon={FileText} />
        <Kpi label="سارية" value={ar(counts.valid)} delta="لا إجراء مطلوب" up icon={CheckCircle2} featured />
        <Kpi label="تقترب من الانتهاء" value={ar(counts.expiring)} delta="خلال ٣٠ يوماً" icon={AlertTriangle} accent />
        <Kpi label="منتهية" value={ar(counts.expired)} delta="تتطلب تجديداً فورياً" icon={XCircle} danger />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="grid min-w-0 gap-4">
          <div className="rounded-2xl border border-line bg-white p-4">
            <div className="flex items-center gap-2 rounded-xl bg-sand px-3.5 py-2.5">
              <Search className="h-4 w-4 text-muted" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="ابحث بالاسم، المرجع أو الجهة المُصدرة..." className="w-full bg-transparent text-[13px] outline-none placeholder:text-muted/60" />
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {FILTERS.map((f) => (
                <button key={f.id} onClick={() => setFilter(f.id)}
                  className={`rounded-lg px-3 py-1.5 text-[11.5px] font-semibold transition ${filter === f.id ? 'bg-brand text-sand' : 'bg-sand-2 text-brand hover:bg-line'}`}>
                  {f.label}
                </button>
              ))}
              <span className="mx-1 w-px bg-line" />
              {['الكل', ...DOC_CATEGORIES].map((c) => (
                <button key={c} onClick={() => setCat(c)}
                  className={`rounded-lg px-3 py-1.5 text-[11.5px] font-semibold transition ${cat === c ? 'bg-accent text-ink' : 'bg-sand text-muted hover:bg-sand-2'}`}>
                  {c}
                </button>
              ))}
            </div>
          </div>

          <Panel title="خزنة الوثائق" hint={`${ar(list.length)} وثيقة`}>
            <div className="mt-3">
              <DataTable
                min={780}
                head={['الوثيقة', 'التصنيف', 'المرجع', 'الجهة', 'الانتهاء', 'الحالة', '']}
                rows={list.map((d) => {
                  const st = statusOf(d.days);
                  const Icon = ICONS[st];
                  return [
                    <div>
                      <span className="flex items-center gap-2 font-semibold text-ink">
                        <span className={`h-2 w-2 rounded-full ${STATUS_META[st].dot}`} />{d.name}
                      </span>
                      <span className="mt-0.5 block text-[10px] text-muted">{d.owner} · {d.size}</span>
                    </div>,
                    <Pill tone="muted">{d.category}</Pill>,
                    <span dir="ltr" className="text-muted">{d.ref}</span>,
                    <span className="text-muted">{d.issuer}</span>,
                    <div>
                      <span className="block text-[12px] text-ink">{d.expires}</span>
                      <span className={`text-[10px] ${st === 'expired' ? 'text-red-500' : st === 'expiring' ? 'text-accent' : 'text-muted'}`}>
                        {d.days < 0 ? `منتهية منذ ${ar(Math.abs(d.days))} يوم` : `بقي ${ar(d.days)} يوم`}
                      </span>
                    </div>,
                    <span className={`inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-[11px] font-semibold ${STATUS_META[st].chip}`}>
                      <Icon className="h-3 w-3" />{STATUS_META[st].label}
                    </span>,
                    <button className="text-muted hover:text-brand" aria-label="تنزيل"><Download className="h-3.5 w-3.5" /></button>,
                  ];
                })}
              />
            </div>
          </Panel>
        </div>

        <div className="grid h-max min-w-0 gap-4">
          <Panel title="جدول التذكير التلقائي" hint="Automatic reminders">
            <p className="mt-3 text-[12px] leading-7 text-muted">
              يُرسل النظام تنبيهاً على الإشعارات والواتساب والبريد قبل كل انتهاء:
            </p>
            <div className="mt-4 grid gap-2">
              {REMINDER_LADDER.map((d, i) => (
                <motion.div
                  key={d} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06 }}
                  className="flex items-center gap-3 rounded-xl bg-sand px-4 py-3"
                >
                  <BellRing className="h-4 w-4 shrink-0 text-accent" />
                  <span className="text-[13px] font-semibold text-ink">قبل {ar(d)} {d === 1 ? 'يوم' : 'يوماً'}</span>
                  <span className="mr-auto text-[10px] text-muted">مُفعّل</span>
                </motion.div>
              ))}
            </div>
            <div className="mt-4 rounded-xl border-r-4 border-accent bg-accent/10 px-4 py-3">
              <p className="text-[12.5px] leading-7 text-ink">
                <b>مثال:</b> <span dir="ltr">«License expires in 30 days»</span> — رخصة البلدية تنتهي خلال ٣٠ يوماً.
              </p>
            </div>
          </Panel>

          <Panel title="العدّاد التنازلي">
            <ul className="mt-4 grid gap-3">
              {upcoming.map((d) => {
                const st = statusOf(d.days);
                return (
                  <li key={d.id}>
                    <div className="flex items-center justify-between text-[12px]">
                      <span className="font-medium text-ink">{d.name}</span>
                      <span className={st === 'expiring' ? 'font-semibold text-accent' : 'text-muted'}>{ar(d.days)} يوم</span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full rounded-full bg-sand-2">
                      <motion.div
                        initial={{ width: 0 }} animate={{ width: `${100 - Math.min(100, (d.days / 40) * 100)}%` }}
                        className={`h-full rounded-full ${d.days <= 14 ? 'bg-red-500' : 'bg-accent'}`}
                      />
                    </div>
                  </li>
                );
              })}
            </ul>
          </Panel>

          <Panel title="أثر الامتثال">
            <div className="mt-3 grid gap-3">
              <Kpi label="غرامات متفاداة" value={money(12500)} delta="منذ تفعيل التنبيهات" up icon={Wallet} />
              <Kpi label="متوسط وقت التجديد" value="٤ أيام" delta="قبل الانتهاء" up icon={CalendarClock} />
            </div>
          </Panel>
        </div>
      </div>
    </div>
  );
}
