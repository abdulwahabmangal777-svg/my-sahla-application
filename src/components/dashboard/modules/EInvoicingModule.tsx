import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { motion } from 'framer-motion';
import {
  ScanLine, Layers, ArrowLeft, Check, AlertTriangle, Copy, Send, Loader2,
  ShieldCheck, Code2, Plus, Trash2, RefreshCw, Server,
} from 'lucide-react';
import { ActionBtn, DataTable, Kpi, ModuleHead, Panel, Pill, Tabs } from '../kit';
import { invoiceService, newUuid, nowStamp } from '../../../lib/einvoicing/invoiceService';
import type { InvoiceLine, SubmissionResult } from '../../../lib/einvoicing/types';
import { ar, money, type Onboarding } from '../../../lib/store';

type Tab = 'issue' | 'architecture' | 'log' | 'settings';

const LAYERS = [
  { name: 'SAHLA', en: 'UI · Modules', desc: 'نقطة البيع، المبيعات، المالية — تطلب "أصدر فاتورة" فقط، ولا تعرف شيئاً عن ZATCA.' },
  { name: 'Invoice Service', en: 'Business rules', desc: 'الترقيم، الإجماليات، الضريبة، الخصومات والعملة. منطق أعمال نقي قابل للاختبار.' },
  { name: 'E-Invoicing Adapter', en: 'Port / Interface', desc: 'عقد موحّد: render · buildQr · hash · validate · submit. أي مزوّد ينفّذ هذا العقد.' },
  { name: 'ZATCA Integration', en: 'Concrete adapter', desc: 'UBL 2.1 XML · TLV QR · CSID · Reporting/Clearance. المكان الوحيد الذي يتغيّر عند تغير المواصفة.' },
];

const LOG = [
  { id: 'INV-00118', type: 'مبسطة', channel: 'Reporting', status: 'reported', at: 'اليوم ١٢:٤٢م', total: 281.75 },
  { id: 'INV-00117', type: 'ضريبية', channel: 'Clearance', status: 'cleared', at: 'اليوم ١١:٥٤ص', total: 5577.5 },
  { id: 'INV-00116', type: 'مبسطة', channel: 'Reporting', status: 'reported', at: 'اليوم ١١:٣٠ص', total: 110.4 },
  { id: 'INV-00115', type: 'ضريبية', channel: 'Clearance', status: 'rejected', at: 'أمس ٤:١٢م', total: 2415 },
  { id: 'INV-00114', type: 'مبسطة', channel: 'Reporting', status: 'reported', at: 'أمس ٢:٠٥م', total: 356.5 },
];

const STATUS_LABEL: Record<string, { l: string; t: 'brand' | 'accent' | 'red' | 'muted' }> = {
  reported: { l: 'مُبلّغ عنها', t: 'brand' },
  cleared: { l: 'مُجازة', t: 'brand' },
  rejected: { l: 'مرفوضة', t: 'red' },
  signed: { l: 'موقّعة', t: 'accent' },
  draft: { l: 'مسودة', t: 'muted' },
};

export default function EInvoicingModule({ data }: { data: Onboarding }) {
  const [tab, setTab] = useState<Tab>('issue');
  const [type, setType] = useState<'simplified' | 'standard'>('simplified');
  const [buyer, setBuyer] = useState({ name: 'عميل نقدي', vatNumber: '' });
  const [lines, setLines] = useState<InvoiceLine[]>([
    { id: 1, name: 'مندي لحم', qty: 2, unitPrice: 65, vatRate: 15 },
    { id: 2, name: 'قهوة عربية', qty: 3, unitPrice: 15, vatRate: 15 },
  ]);
  const [result, setResult] = useState<SubmissionResult | null>(null);
  const [sending, setSending] = useState(false);
  const [qrImg, setQrImg] = useState('');
  const [copied, setCopied] = useState('');
  // Identity of the document being drafted. Kept in state so the UUID and
  // timestamp stay stable across renders instead of churning every keystroke.
  const [doc, setDoc] = useState(() => ({ counter: 119, uuid: newUuid(), issuedAt: nowStamp() }));

  const seller = {
    name: data.businessName || 'مطعم نجد الأصيل',
    vatNumber: data.vatNumber && data.vatNumber.length === 15 ? data.vatNumber : '300012345600003',
    crNumber: data.cr || '1010774411',
    street: data.address || 'طريق الملك عبدالعزيز',
    district: data.district || 'الملقا',
    city: data.city || 'الرياض',
    country: 'SA',
  };

  // Pure derivations — cheap, deterministic, and safe to recompute on render.
  const invoice = invoiceService.draft({ ...doc, seller, buyer, lines, type });
  const preview = invoiceService.preview(invoice);

  useEffect(() => {
    QRCode.toDataURL(preview.qr, { margin: 1, width: 260, color: { dark: '#0B1F1A', light: '#F7F2E7' } })
      .then(setQrImg).catch(() => setQrImg(''));
  }, [preview.qr]);

  const issue = async () => {
    setSending(true);
    setResult(null);
    const r = await invoiceService.issue(invoice);
    setResult(r);
    setSending(false);
  };

  /** Start a fresh document: new counter, new UUID, new timestamp. */
  const resetDoc = () => {
    setDoc((d) => ({ counter: d.counter + 1, uuid: newUuid(), issuedAt: nowStamp() }));
    setResult(null);
  };

  const copy = (text: string, key: string) => {
    navigator.clipboard?.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(''), 1600);
  };

  const setLine = (id: number, patch: Partial<InvoiceLine>) =>
    setLines((ls) => ls.map((l) => (l.id === id ? { ...l, ...patch } : l)));

  return (
    <div>
      <ModuleHead icon={ScanLine} title="الفوترة الإلكترونية" en="E-Invoicing · ZATCA-ready architecture">
        <Pill tone="brand">{invoiceService.provider.name}</Pill>
        {tab === 'issue' && <ActionBtn label="مستند جديد" icon={Plus} variant="ghost" onClick={resetDoc} />}
      </ModuleHead>

      <div className="mt-6">
        <Tabs<Tab>
          value={tab} onChange={setTab}
          tabs={[
            { id: 'issue', label: 'إصدار فاتورة' },
            { id: 'architecture', label: 'البنية المعمارية' },
            { id: 'log', label: 'سجل الإرسال', badge: LOG.length },
            { id: 'settings', label: 'الإعدادات' },
          ]}
        />
      </div>

      <div className="mt-5 grid gap-4">
        {tab === 'issue' && (
          <div className="grid gap-4 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
            <div className="grid min-w-0 gap-4">
              <Panel title="نوع الفاتورة">
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {[
                    { id: 'simplified' as const, t: 'فاتورة مبسطة', s: 'B2C · إبلاغ (Reporting) خلال ٢٤ ساعة' },
                    { id: 'standard' as const, t: 'فاتورة ضريبية', s: 'B2B · إجازة (Clearance) قبل المشاركة' },
                  ].map((o) => (
                    <button
                      key={o.id}
                      onClick={() => { setType(o.id); setResult(null); if (o.id === 'standard' && !buyer.vatNumber) setBuyer({ name: 'مؤسسة الواحة التجارية', vatNumber: '311111111100003' }); }}
                      className={`rounded-2xl border p-4 text-right transition ${type === o.id ? 'border-accent bg-brand text-sand' : 'border-line bg-sand/60 hover:bg-white'}`}
                    >
                      <span className="block text-[13px] font-semibold">{o.t}</span>
                      <span className={`mt-1 block text-[11px] leading-5 ${type === o.id ? 'text-sand/65' : 'text-muted'}`}>{o.s}</span>
                    </button>
                  ))}
                </div>
              </Panel>

              <Panel title="بيانات المشتري">
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <Field label="اسم المشتري" value={buyer.name} onChange={(v) => setBuyer({ ...buyer, name: v })} />
                  <Field label={`الرقم الضريبي ${type === 'standard' ? '(مطلوب)' : '(اختياري)'}`} value={buyer.vatNumber} dir="ltr" onChange={(v) => setBuyer({ ...buyer, vatNumber: v.replace(/\D/g, '').slice(0, 15) })} />
                </div>
              </Panel>

              <Panel
                title="بنود الفاتورة"
                action={
                  <button
                    onClick={() => setLines([...lines, { id: Date.now(), name: 'بند جديد', qty: 1, unitPrice: 0, vatRate: 15 }])}
                    className="inline-flex items-center gap-1 rounded-lg bg-sand-2 px-2.5 py-1.5 text-[11px] font-semibold text-brand hover:bg-brand hover:text-sand"
                  >
                    <Plus className="h-3 w-3" /> إضافة بند
                  </button>
                }
              >
                <div className="mt-3 grid gap-2">
                  {lines.map((l) => (
                    <div key={l.id} className="grid grid-cols-[minmax(0,1fr)_60px_84px_64px_28px] items-center gap-2 rounded-xl bg-sand px-3 py-2.5">
                      <input value={l.name} aria-label="اسم البند" onChange={(e) => setLine(l.id, { name: e.target.value })} className="w-full min-w-0 bg-transparent text-[12.5px] font-medium text-ink outline-none" />
                      <input value={l.qty} inputMode="numeric" aria-label="الكمية" onChange={(e) => setLine(l.id, { qty: Number(e.target.value.replace(/\D/g, '')) || 0 })} className="w-full min-w-0 rounded-lg border border-line bg-white px-2 py-1.5 text-center text-[12px] outline-none" />
                      <input value={l.unitPrice} inputMode="decimal" aria-label="سعر الوحدة" onChange={(e) => setLine(l.id, { unitPrice: Number(e.target.value.replace(/[^\d.]/g, '')) || 0 })} className="w-full min-w-0 rounded-lg border border-line bg-white px-2 py-1.5 text-center text-[12px] outline-none" />
                      <select value={l.vatRate} aria-label="نسبة الضريبة" onChange={(e) => setLine(l.id, { vatRate: Number(e.target.value) })} className="w-full min-w-0 rounded-lg border border-line bg-white px-1 py-1.5 text-center text-[11px] outline-none">
                        <option value={15}>٪١٥</option>
                        <option value={0}>٪٠</option>
                      </select>
                      <button onClick={() => setLines(lines.filter((x) => x.id !== l.id))} className="text-muted hover:text-red-500" aria-label="حذف"><Trash2 className="h-3.5 w-3.5" /></button>
                    </div>
                  ))}
                  <div className="grid grid-cols-[minmax(0,1fr)_60px_84px_64px_28px] gap-2 px-3 text-[10px] text-muted">
                    <span>البند</span><span className="text-center">الكمية</span><span className="text-center">السعر</span><span className="text-center">الضريبة</span><span />
                  </div>
                </div>

                <div className="mt-4 grid gap-1.5 rounded-2xl bg-ink px-4 py-4 text-sand">
                  <Row k="الإجمالي قبل الضريبة" v={money(preview.totals.taxableAmount)} />
                  <Row k="ضريبة القيمة المضافة" v={money(preview.totals.vatAmount)} />
                  <div className="mt-1 flex items-center justify-between border-t border-white/15 pt-2.5">
                    <span className="text-[13px] font-semibold">الإجمالي المستحق</span>
                    <span className="font-display text-xl font-bold text-accent">{money(preview.totals.total)}</span>
                  </div>
                </div>
              </Panel>
            </div>

            <div className="grid min-w-0 gap-4">
              <Panel title="معاينة الفاتورة" hint={invoice.id}>
                <div className="mt-4 rounded-2xl border border-line bg-sand p-5">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-display text-[15px] font-bold text-ink">{seller.name}</p>
                      <p className="mt-0.5 text-[10px] text-muted">الرقم الضريبي: <span dir="ltr">{seller.vatNumber}</span></p>
                      <p className="text-[10px] text-muted">السجل التجاري: <span dir="ltr">{seller.crNumber}</span></p>
                    </div>
                    <Pill tone={type === 'standard' ? 'ink' : 'accent'}>{type === 'standard' ? 'فاتورة ضريبية' : 'فاتورة مبسطة'}</Pill>
                  </div>
                  <div className="my-3 border-t border-dashed border-line" />
                  <div className="grid gap-1 text-[11px] text-muted">
                    <span>المشتري: <b className="text-ink">{buyer.name}</b></span>
                    {buyer.vatNumber && <span dir="rtl">الرقم الضريبي: <span dir="ltr">{buyer.vatNumber}</span></span>}
                    <span>التاريخ: <span dir="ltr">{invoice.issuedAt.replace('T', ' ').replace('Z', '')}</span></span>
                  </div>
                  <div className="my-3 border-t border-dashed border-line" />
                  <div className="grid gap-1.5">
                    {lines.map((l) => (
                      <div key={l.id} className="flex items-center justify-between text-[12px]">
                        <span className="text-foreground/85">{l.name} <span className="text-muted">×{ar(l.qty)}</span></span>
                        <span className="text-ink">{money(l.qty * l.unitPrice)}</span>
                      </div>
                    ))}
                  </div>
                  <div className="my-3 border-t border-dashed border-line" />
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] text-muted">الإجمالي شامل الضريبة</span>
                    <span className="font-display text-lg font-bold text-brand">{money(preview.totals.total)}</span>
                  </div>
                  <div className="mt-4 flex justify-center">
                    {qrImg
                      ? <img src={qrImg} alt="ZATCA QR" className="h-32 w-32 rounded-lg" />
                      : <div className="grid h-32 w-32 place-items-center rounded-lg bg-sand-2 text-[10px] text-muted">QR</div>}
                  </div>
                  <p className="mt-2 text-center text-[9px] text-muted">TLV Base64 · Tags ١-٥ وفق مواصفة ZATCA</p>
                </div>
              </Panel>

              {(preview.check.errors.length > 0 || preview.check.warnings.length > 0) && (
                <Panel title="فحص المطابقة قبل الإرسال">
                  <ul className="mt-3 grid gap-2">
                    {preview.check.errors.map((e) => (
                      <li key={e} className="flex items-start gap-2 rounded-xl bg-red-50 px-3 py-2.5 text-[12px] leading-6 text-red-600">
                        <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" /> {e}
                      </li>
                    ))}
                    {preview.check.warnings.map((w) => (
                      <li key={w} className="flex items-start gap-2 rounded-xl bg-accent/10 px-3 py-2.5 text-[12px] leading-6 text-accent">
                        <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" /> {w}
                      </li>
                    ))}
                  </ul>
                </Panel>
              )}

              <button
                onClick={issue}
                disabled={sending}
                className="flex items-center justify-center gap-2 rounded-2xl bg-brand py-3.5 text-[13px] font-semibold text-sand transition hover:bg-brand-600 disabled:opacity-60"
              >
                {sending ? <><Loader2 className="h-4 w-4 animate-spin" /> جارٍ الإرسال إلى منصة فاتورة...</>
                  : <><Send className="h-4 w-4" /> {type === 'standard' ? 'إرسال للإجازة (Clearance)' : 'إبلاغ (Reporting)'}</>}
              </button>

              {result && (
                <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
                  <Panel title="نتيجة الإرسال">
                    <div className="mt-3 grid gap-2.5">
                      <div className={`flex items-center gap-2.5 rounded-xl px-4 py-3 ${result.errors.length ? 'bg-red-50 text-red-600' : 'bg-brand/10 text-brand'}`}>
                        {result.errors.length ? <AlertTriangle className="h-4 w-4" /> : <Check className="h-4 w-4" />}
                        <span className="text-[13px] font-semibold">{STATUS_LABEL[result.status].l} · قناة {result.channel === 'clearance' ? 'الإجازة' : 'الإبلاغ'}</span>
                      </div>
                      <CodeRow label="UUID" value={result.uuid} onCopy={() => copy(result.uuid, 'uuid')} copied={copied === 'uuid'} />
                      <CodeRow label="Invoice Hash (SHA-256)" value={result.invoiceHash} onCopy={() => copy(result.invoiceHash, 'hash')} copied={copied === 'hash'} />
                      <CodeRow label="QR (TLV · Base64)" value={result.qrBase64} onCopy={() => copy(result.qrBase64, 'qr')} copied={copied === 'qr'} />
                    </div>
                  </Panel>
                </motion.div>
              )}

              <Panel title="UBL 2.1 XML" action={
                <button onClick={() => copy(preview.xml, 'xml')} className="inline-flex items-center gap-1 rounded-lg bg-sand-2 px-2.5 py-1.5 text-[11px] font-semibold text-brand hover:bg-brand hover:text-sand">
                  {copied === 'xml' ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />} نسخ
                </button>
              }>
                <pre dir="ltr" className="mt-3 max-h-72 w-full max-w-full overflow-auto rounded-xl bg-ink p-4 text-left text-[10.5px] leading-5 text-sand/80">
                  <code className="whitespace-pre">{preview.xml}</code>
                </pre>
              </Panel>
            </div>
          </div>
        )}

        {tab === 'architecture' && (
          <>
            <Panel title="مبدأ العزل (Isolation principle)">
              <p className="mt-3 text-[13px] leading-8 text-muted">
                لا ننشر منطق ZATCA داخل كود التطبيق. كل ما يخصّ المواصفة — قاموس البيانات، معيار XML، متطلبات الأمان والتكامل —
                محصور داخل طبقة واحدة. إذا تغيرت مواصفة الـ API، يُحدّث <b className="text-brand">Adapter فقط</b> دون لمس أي وحدة أخرى في سَهلة.
              </p>
              <div className="mt-6 grid gap-2">
                {LAYERS.map((l, i) => (
                  <motion.div key={l.name} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
                    <div className={`flex flex-wrap items-center gap-4 rounded-2xl border p-5 ${i === 3 ? 'border-accent bg-accent/10' : i === 2 ? 'border-brand/40 bg-brand/5' : 'border-line bg-sand'}`}>
                      <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl font-display text-sm font-bold ${i === 3 ? 'bg-accent text-ink' : 'bg-ink text-accent-200'}`}>
                        {ar(i + 1)}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-display text-[15px] font-bold text-ink" dir="ltr">{l.name}</span>
                          <Pill tone="muted">{l.en}</Pill>
                        </div>
                        <p className="mt-1.5 text-[12.5px] leading-7 text-muted">{l.desc}</p>
                      </div>
                    </div>
                    {i < LAYERS.length - 1 && (
                      <div className="flex justify-center py-1"><ArrowLeft className="h-4 w-4 -rotate-90 text-accent" /></div>
                    )}
                  </motion.div>
                ))}
              </div>
            </Panel>

            <div className="grid gap-4 lg:grid-cols-2">
              <Panel title="عقد الـ Adapter" hint="TypeScript interface">
                <pre dir="ltr" className="mt-3 w-full max-w-full overflow-auto rounded-xl bg-ink p-4 text-left text-[10.5px] leading-5 text-sand/80">
<code>{`interface EInvoicingAdapter {
  render(inv, totals): string       // UBL 2.1 XML
  buildQr(inv, totals): string      // TLV → Base64
  hash(inv, totals): Promise<string>// SHA-256 chain
  validate(inv): { errors, warnings }
  submit(inv, totals): Promise<SubmissionResult>
}`}</code>
                </pre>
                <p className="mt-3 text-[12px] leading-7 text-muted">
                  أي مزوّد آخر (مزود معتمد، أو دولة أخرى) يُنفّذ نفس العقد ويُركّب مكان ZatcaAdapter بسطر واحد.
                </p>
              </Panel>
              <Panel title="ما يغطيه التكامل">
                <ul className="mt-3 grid gap-2">
                  {[
                    { i: Code2, t: 'Data Dictionary', d: 'تطابق حقول الفاتورة مع قاموس بيانات الهيئة.' },
                    { i: Layers, t: 'XML Implementation', d: 'UBL 2.1 بملحق المملكة (KSA profile).' },
                    { i: ShieldCheck, t: 'Security', d: 'CSID، توقيع رقمي، وسلسلة hash لمنع العبث (PIH/ICV).' },
                    { i: Server, t: 'Integration', d: 'إبلاغ للمبسطة وإجازة للضريبية مع إعادة محاولة تلقائية.' },
                  ].map((r) => (
                    <li key={r.t} className="flex items-start gap-3 rounded-xl bg-sand px-4 py-3">
                      <r.i className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      <div>
                        <p className="text-[13px] font-semibold text-ink" dir="ltr">{r.t}</p>
                        <p className="mt-0.5 text-[12px] leading-6 text-muted">{r.d}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </Panel>
            </div>
          </>
        )}

        {tab === 'log' && (
          <>
            <div className="grid gap-3 sm:grid-cols-4">
              <Kpi label="مُرسلة اليوم" value={ar(3)} delta="كلها ناجحة" up icon={Send} />
              <Kpi label="إجازة (Clearance)" value={ar(1)} delta="B2B" up icon={ShieldCheck} />
              <Kpi label="إبلاغ (Reporting)" value={ar(2)} delta="B2C" up icon={ScanLine} featured />
              <Kpi label="مرفوضة" value={ar(1)} delta="رقم ضريبي ناقص" icon={AlertTriangle} danger />
            </div>
            <Panel title="سجل الإرسال إلى منصة فاتورة">
              <div className="mt-3">
                <DataTable
                  head={['الفاتورة', 'النوع', 'القناة', 'الإجمالي', 'الحالة', 'الوقت', '']}
                  rows={LOG.map((l) => [
                    <span dir="ltr" className="font-semibold text-ink">{l.id}</span>,
                    <Pill tone="muted">{l.type}</Pill>,
                    <span dir="ltr" className="text-muted">{l.channel}</span>,
                    money(l.total),
                    <Pill tone={STATUS_LABEL[l.status].t}>{STATUS_LABEL[l.status].l}</Pill>,
                    <span className="text-muted">{l.at}</span>,
                    l.status === 'rejected'
                      ? <button className="inline-flex items-center gap-1 rounded-lg bg-red-100 px-2.5 py-1 text-[11px] font-semibold text-red-600"><RefreshCw className="h-3 w-3" /> إعادة</button>
                      : <span className="text-[11px] text-muted">—</span>,
                  ])}
                />
              </div>
            </Panel>
          </>
        )}

        {tab === 'settings' && (
          <div className="grid gap-4 lg:grid-cols-2">
            <Panel title="بيانات البائع المسجلة">
              <div className="mt-3 grid gap-2">
                {[
                  ['اسم المنشأة', seller.name],
                  ['الرقم الضريبي', seller.vatNumber],
                  ['السجل التجاري', seller.crNumber],
                  ['العنوان', `${seller.street}، ${seller.district}، ${seller.city}`],
                ].map(([k, v]) => (
                  <div key={k} className="flex items-center justify-between rounded-xl bg-sand px-4 py-3">
                    <span className="text-[11px] text-muted">{k}</span>
                    <span className="text-[13px] font-semibold text-ink" dir="auto">{v}</span>
                  </div>
                ))}
              </div>
            </Panel>
            <Panel title="حالة التكامل">
              <div className="mt-3 grid gap-2">
                {[
                  ['المزوّد النشط', invoiceService.provider.name, 'brand'],
                  ['إصدار المواصفة', invoiceService.provider.version, 'muted'],
                  ['شهادة CSID', 'سارية حتى ٣١ ديسمبر ٢٠٢٥', 'brand'],
                  ['البيئة', 'Production (إنتاج)', 'accent'],
                  ['سلسلة التجزئة PIH/ICV', 'متصلة · العدّاد ١١٩', 'brand'],
                ].map(([k, v, t]) => (
                  <div key={k} className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-sand px-4 py-3">
                    <span className="text-[11px] text-muted">{k}</span>
                    <Pill tone={t as 'brand'}>{v}</Pill>
                  </div>
                ))}
              </div>
              <ActionBtn label="تجديد الشهادة" icon={RefreshCw} variant="ghost" />
            </Panel>
          </div>
        )}
      </div>
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-center justify-between text-[12px]">
      <span className="text-sand/60">{k}</span>
      <span className="text-sand">{v}</span>
    </div>
  );
}

function Field({ label, value, onChange, dir }: { label: string; value: string; onChange: (v: string) => void; dir?: 'ltr' | 'rtl' }) {
  return (
    <div>
      <label className="mb-1.5 block text-[11px] font-semibold text-foreground/70">{label}</label>
      <input value={value} dir={dir} onChange={(e) => onChange(e.target.value)} className="w-full rounded-xl border border-line bg-sand px-3.5 py-2.5 text-[13px] outline-none focus:border-accent" />
    </div>
  );
}

function CodeRow({ label, value, onCopy, copied }: { label: string; value: string; onCopy: () => void; copied: boolean }) {
  return (
    <div className="min-w-0 rounded-xl bg-sand px-4 py-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[10px] font-semibold text-muted" dir="ltr">{label}</span>
        <button onClick={onCopy} className="shrink-0 text-muted hover:text-brand" aria-label="نسخ">
          {copied ? <Check className="h-3.5 w-3.5 text-brand" /> : <Copy className="h-3.5 w-3.5" />}
        </button>
      </div>
      {/* break-all (not truncate): these are long unbroken tokens, and a
          nowrap value would inflate the grid track's max-content width. */}
      <p dir="ltr" className="mt-1 min-w-0 break-all text-left font-mono text-[11px] text-ink">{value}</p>
    </div>
  );
}
