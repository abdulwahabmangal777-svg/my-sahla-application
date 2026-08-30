import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Search, Building2, ShieldCheck, Ban, ArrowUpDown, X, CheckCircle2,
  Eye, Activity, MapPin, Phone, CreditCard, Users, Lock,
} from 'lucide-react';
import { AdmBtn, AdmChip, AdmHead, AdmKpi, AdmPanel, AdmTable } from '../kit';
import { arn, compact, sar } from '../../../lib/admin/tokens';
import { ADMIN_BUSINESSES, BUSINESS_ACTIVITY, type AdminBusiness } from '../../../lib/admin/data';
import { can } from '../../../lib/admin/rbac';

const STATUS_TONE = {
  'نشط': 'green', 'موقوف': 'red', 'تجريبي': 'amber', 'بانتظار التوثيق': 'violet',
} as const;

const PLANS = ['البداية', 'النمو', 'الاحتراف', 'المؤسسات'];

export default function Businesses({ role }: { role: string }) {
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('الكل');
  const [open, setOpen] = useState<AdminBusiness | null>(null);
  const [overrides, setOverrides] = useState<Record<string, Partial<AdminBusiness>>>({});
  const [toast, setToast] = useState('');

  const list = useMemo(() => ADMIN_BUSINESSES.map((b) => ({ ...b, ...overrides[b.id] })).filter((b) => {
    const okQ = !q || b.name.includes(q) || b.owner.includes(q) || b.id.includes(q) || b.cr.includes(q);
    const okS = status === 'الكل' || b.status === status;
    return okQ && okS;
  }), [q, status, overrides]);

  const act = (b: AdminBusiness, patch: Partial<AdminBusiness>, msg: string) => {
    setOverrides((o) => ({ ...o, [b.id]: { ...o[b.id], ...patch } }));
    setOpen((cur) => (cur && cur.id === b.id ? { ...cur, ...patch } : cur));
    setToast(msg);
    setTimeout(() => setToast(''), 2400);
  };

  const maySuspend = can(role, 'businesses.suspend', 'platform');
  const mayVerify = can(role, 'businesses.verify', 'platform');
  const mayPlan = can(role, 'businesses.change_plan', 'platform');

  return (
    <div className="grid gap-5">
      <AdmHead title="المنشآت" en="Businesses · search · verify · suspend · change plan" />

      <div className="grid gap-3 sm:grid-cols-4">
        <AdmKpi label="الإجمالي" value={arn(4820)} sub="كل المنشآت" icon={Building2} tone="cyan" />
        <AdmKpi label="موثّقة" value={arn(3610)} sub="٪٧٥" icon={ShieldCheck} tone="green" />
        <AdmKpi label="بانتظار التوثيق" value={arn(284)} sub="تحتاج مراجعة" icon={Eye} tone="violet" />
        <AdmKpi label="موقوفة" value={arn(96)} sub="مخالفات أو دفع" icon={Ban} tone="red" />
      </div>

      <AdmPanel>
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-adm-line bg-adm-bg/60 px-3 py-2">
            <Search className="h-3.5 w-3.5 shrink-0 text-adm-muted" />
            <input
              value={q} onChange={(e) => setQ(e.target.value)}
              aria-label="بحث في المنشآت"
              placeholder="ابحث بالاسم، المالك، رقم السجل أو المعرّف..."
              className="w-full bg-transparent text-[12.5px] outline-none placeholder:text-adm-muted/60"
            />
          </div>
          <div className="flex flex-wrap gap-1">
            {['الكل', 'نشط', 'تجريبي', 'بانتظار التوثيق', 'موقوف'].map((s) => (
              <button
                key={s} onClick={() => setStatus(s)}
                className={`rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition ${
                  status === s ? 'bg-adm-cyan text-adm-bg' : 'border border-adm-line text-adm-muted hover:text-adm-text'
                }`}
              >{s}</button>
            ))}
          </div>
          <span className="adm-mono text-[10.5px] text-adm-muted">{arn(list.length)} نتيجة</span>
        </div>
      </AdmPanel>

      <AdmPanel title="سجل المنشآت" hint="اضغط على الاسم لفتح الملف">
        <AdmTable
          min={980}
          head={['المنشأة', 'المالك', 'القطاع', 'المدينة', 'الباقة', 'المستخدمون', 'طلبات ٣٠ي', 'GMV ٣٠ي', 'الحالة', '']}
          rows={list.map((b) => [
            <button onClick={() => setOpen(b)} className="text-right">
              <span className="flex items-center gap-1.5 font-semibold text-adm-text hover:text-adm-cyan">
                {b.name}
                {b.verified && <ShieldCheck className="h-3 w-3 shrink-0 text-adm-green" />}
              </span>
              <span className="adm-mono block text-[9.5px] text-adm-muted" dir="ltr">{b.id}</span>
            </button>,
            <span className="whitespace-nowrap">{b.owner}</span>,
            <AdmChip>{b.type}</AdmChip>,
            <span className="text-adm-muted">{b.city}</span>,
            <AdmChip tone={b.plan === 'المؤسسات' ? 'violet' : b.plan === 'الاحتراف' ? 'amber' : b.plan === 'النمو' ? 'cyan' : 'muted'}>{b.plan}</AdmChip>,
            <span className="adm-mono">{arn(b.users)}</span>,
            <span className="adm-mono">{arn(b.orders30)}</span>,
            <span className="adm-mono">{compact(b.gmv30)}</span>,
            <AdmChip tone={STATUS_TONE[b.status]}>{b.status}</AdmChip>,
            <button onClick={() => setOpen(b)} className="text-adm-muted hover:text-adm-cyan" aria-label="عرض"><Eye className="h-3.5 w-3.5" /></button>,
          ])}
        />
      </AdmPanel>

      {/* Detail drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-sm"
          >
            <motion.aside
              initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 240 }}
              onClick={(e) => e.stopPropagation()}
              className="absolute inset-y-0 left-0 w-full max-w-xl overflow-y-auto border-r border-adm-line bg-adm-bg"
            >
              <div className="sticky top-0 z-10 flex items-start justify-between gap-3 border-b border-adm-line bg-adm-bg/95 px-5 py-4 backdrop-blur">
                <div className="min-w-0">
                  <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-adm-text">
                    {open.name}
                    {open.verified && <ShieldCheck className="h-4 w-4 shrink-0 text-adm-green" />}
                  </h2>
                  <p className="adm-mono mt-0.5 text-[10px] text-adm-muted" dir="ltr">{open.id} · CR {open.cr}</p>
                </div>
                <button onClick={() => setOpen(null)} className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-adm-muted hover:bg-white/5" aria-label="إغلاق">
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="grid gap-4 px-5 py-5">
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {[
                    { i: Users, k: 'المالك', v: open.owner },
                    { i: Phone, k: 'الجوال', v: open.phone, ltr: true },
                    { i: MapPin, k: 'المدينة', v: open.city },
                    { i: CreditCard, k: 'الرقم الضريبي', v: open.vat, ltr: true },
                  ].map((r) => (
                    <div key={r.k} className="flex items-start gap-2.5 rounded-lg border border-adm-line bg-adm-panel px-3 py-2.5">
                      <r.i className="mt-0.5 h-3.5 w-3.5 shrink-0 text-adm-muted" />
                      <div className="min-w-0">
                        <p className="text-[9.5px] text-adm-muted">{r.k}</p>
                        <p className="truncate text-[12px] font-semibold text-adm-text" dir={r.ltr ? 'ltr' : 'rtl'}>{r.v}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-3 gap-2.5">
                  <Mini k="المستخدمون" v={arn(open.users)} />
                  <Mini k="طلبات ٣٠ يوم" v={arn(open.orders30)} />
                  <Mini k="GMV ٣٠ يوم" v={sar(open.gmv30)} />
                </div>

                {/* Actions gated by RBAC */}
                <AdmPanel title="إجراءات إدارية" hint={`الدور الحالي يحدّد المتاح`}>
                  <div className="flex flex-wrap gap-2">
                    {mayVerify ? (
                      <AdmBtn
                        label={open.verified ? 'إلغاء التوثيق' : 'توثيق المنشأة'}
                        icon={CheckCircle2} tone={open.verified ? 'amber' : 'green'}
                        onClick={() => act(open, { verified: !open.verified }, open.verified ? 'تم إلغاء توثيق المنشأة' : 'تم توثيق المنشأة')}
                      />
                    ) : <Denied label="توثيق" />}

                    {maySuspend ? (
                      <AdmBtn
                        label={open.status === 'موقوف' ? 'إعادة التفعيل' : 'إيقاف المنشأة'}
                        icon={Ban} tone={open.status === 'موقوف' ? 'green' : 'red'}
                        onClick={() => act(open, { status: open.status === 'موقوف' ? 'نشط' : 'موقوف' }, open.status === 'موقوف' ? 'تمت إعادة تفعيل المنشأة' : 'تم إيقاف المنشأة')}
                      />
                    ) : <Denied label="إيقاف" />}
                  </div>

                  <div className="mt-4">
                    <p className="mb-1.5 flex items-center gap-1.5 text-[10.5px] text-adm-muted">
                      <ArrowUpDown className="h-3 w-3" /> تغيير الباقة
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {PLANS.map((p) => (
                        <button
                          key={p}
                          disabled={!mayPlan}
                          onClick={() => act(open, { plan: p }, `تم نقل المنشأة إلى باقة ${p}`)}
                          className={`rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition ${
                            open.plan === p ? 'bg-adm-cyan text-adm-bg'
                              : mayPlan ? 'border border-adm-line text-adm-muted hover:text-adm-text'
                                : 'cursor-not-allowed border border-adm-line/50 text-adm-muted/40'
                          }`}
                        >{p}</button>
                      ))}
                    </div>
                    {!mayPlan && <p className="mt-2 text-[10px] text-adm-red">دورك لا يملك صلاحية businesses.change_plan</p>}
                  </div>
                </AdmPanel>

                <AdmPanel title="نشاط المنشأة" hint="activity">
                  <ul className="grid gap-2">
                    {BUSINESS_ACTIVITY.map((a, i) => (
                      <li key={i} className="flex items-start gap-2.5 rounded-lg bg-adm-panel px-3 py-2.5">
                        <Activity className="mt-0.5 h-3.5 w-3.5 shrink-0 text-adm-cyan" />
                        <div className="min-w-0">
                          <p className="text-[11.5px] leading-5 text-adm-text">{a.what}</p>
                          <p className="adm-mono text-[9.5px] text-adm-muted">{a.who} · {a.at}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </AdmPanel>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 left-1/2 z-[80] flex -translate-x-1/2 items-center gap-2 rounded-xl border border-adm-cyan/30 bg-adm-panel-2 px-4 py-3 shadow-2xl"
          >
            <CheckCircle2 className="h-4 w-4 text-adm-green" />
            <span className="text-[12.5px] font-semibold text-adm-text">{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Mini({ k, v }: { k: string; v: string }) {
  return (
    <div className="min-w-0 rounded-lg border border-adm-line bg-adm-panel px-3 py-2.5">
      <p className="text-[9.5px] text-adm-muted">{k}</p>
      <p className="adm-mono mt-0.5 truncate text-[13px] font-bold text-adm-text">{v}</p>
    </div>
  );
}

function Denied({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-lg border border-adm-line/60 px-3 py-2 text-[12px] text-adm-muted/50">
      <Lock className="h-3.5 w-3.5" /> {label} — غير مصرّح
    </span>
  );
}
