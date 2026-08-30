import { useMemo, useState } from 'react';
import {
  Database, Table2, KeyRound, Link2, Copy, Check, Search,
  Code2, Lock, Globe, ScrollText, Filter, Download,
} from 'lucide-react';
import { AdmChip, AdmHead, AdmKpi, AdmPanel, AdmTable } from '../kit';
import { arn } from '../../../lib/admin/tokens';
import { SCHEMA_GROUPS, TABLES, toDDL, type Table } from '../../../lib/admin/schema';
import { API_BASE, ENDPOINTS, ERROR_CODES, METHOD_TONE, type Endpoint } from '../../../lib/admin/api';
import { AUDIT_LOGS } from '../../../lib/admin/data';

/* ------------------------------ Database ------------------------------ */

export function DatabaseSection() {
  const [group, setGroup] = useState('الكل');
  const [q, setQ] = useState('');
  const [open, setOpen] = useState<Table>(TABLES[0]);
  const [copied, setCopied] = useState(false);

  const list = useMemo(
    () => TABLES.filter((t) => (group === 'الكل' || t.group === group)
      && (!q || t.name.includes(q) || t.desc.includes(q) || t.columns.some((c) => c.name.includes(q)))),
    [group, q],
  );

  const totalCols = TABLES.reduce((s, t) => s + t.columns.length, 0);
  const totalFks = TABLES.reduce((s, t) => s + t.columns.filter((c) => c.fk).length, 0);

  const copy = () => {
    navigator.clipboard?.writeText(toDDL(open));
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="grid gap-5">
      <AdmHead title="بنية قاعدة البيانات" en="PostgreSQL schema · MVP">
        <AdmChip tone="cyan">PostgreSQL 16</AdmChip>
        <AdmChip tone="violet">Row-level multi-tenancy</AdmChip>
      </AdmHead>

      <div className="grid gap-3 sm:grid-cols-4">
        <AdmKpi label="الجداول" value={arn(TABLES.length)} sub={`${SCHEMA_GROUPS.length} مجموعات`} icon={Table2} tone="cyan" />
        <AdmKpi label="الأعمدة" value={arn(totalCols)} sub="عبر كل الجداول" icon={Database} tone="violet" />
        <AdmKpi label="المفاتيح الأجنبية" value={arn(totalFks)} sub="مع ON DELETE CASCADE" icon={Link2} tone="amber" />
        <AdmKpi label="عزل المستأجر" value="business_id" sub="مفهرس في كل جدول" icon={KeyRound} tone="green" />
      </div>

      <AdmPanel>
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-adm-line bg-adm-bg/60 px-3 py-2">
            <Search className="h-3.5 w-3.5 shrink-0 text-adm-muted" />
            <input
              value={q} onChange={(e) => setQ(e.target.value)}
              aria-label="بحث في الجداول"
              placeholder="ابحث عن جدول أو عمود..."
              className="w-full bg-transparent text-[12.5px] outline-none placeholder:text-adm-muted/60"
            />
          </div>
          <div className="flex flex-wrap gap-1">
            {['الكل', ...SCHEMA_GROUPS].map((g) => (
              <button
                key={g} onClick={() => setGroup(g)}
                className={`rounded-lg px-2.5 py-1.5 text-[10.5px] font-semibold transition ${
                  group === g ? 'bg-adm-cyan text-adm-bg' : 'border border-adm-line text-adm-muted hover:text-adm-text'
                }`}
              >{g}</button>
            ))}
          </div>
        </div>
      </AdmPanel>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,300px)_minmax(0,1fr)]">
        <AdmPanel title="الجداول" hint={`${arn(list.length)}`} className="h-max">
          <div className="grid max-h-[560px] gap-1 overflow-y-auto">
            {list.map((t) => (
              <button
                key={t.name} onClick={() => setOpen(t)}
                className={`rounded-lg border px-3 py-2 text-right transition ${
                  open.name === t.name ? 'border-adm-cyan/40 bg-adm-cyan/[0.08]' : 'border-adm-line bg-adm-panel hover:border-adm-cyan/25'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="adm-mono truncate text-[11.5px] font-semibold text-adm-text" dir="ltr">{t.name}</span>
                  <span className="adm-mono shrink-0 text-[9px] text-adm-muted">{t.columns.length}</span>
                </div>
                <span className="mt-0.5 block text-[9.5px] text-adm-muted">{t.group} · {t.rows} صف</span>
              </button>
            ))}
          </div>
        </AdmPanel>

        <div className="grid min-w-0 gap-4">
          <AdmPanel
            title={open.name}
            action={<AdmChip tone="violet">{open.group}</AdmChip>}
          >
            <p className="mb-3 text-[11.5px] leading-6 text-adm-muted">{open.desc}</p>
            <AdmTable
              min={560}
              head={['العمود', 'النوع', 'مفتاح', 'يقبل NULL', 'ملاحظة']}
              rows={open.columns.map((c) => [
                <span className="adm-mono font-semibold text-adm-text" dir="ltr">{c.name}</span>,
                <span className="adm-mono text-[10.5px] text-adm-cyan" dir="ltr">{c.type}</span>,
                c.pk ? <AdmChip tone="amber">PK</AdmChip>
                  : c.fk ? <span className="adm-mono text-[10px] text-adm-violet" dir="ltr">FK → {c.fk}</span>
                    : <span className="text-adm-muted">—</span>,
                c.nullable ? <span className="text-adm-muted">نعم</span> : <span className="text-adm-green">لا</span>,
                <span className="text-[10.5px] text-adm-muted">{c.note ?? '—'}</span>,
              ])}
            />
          </AdmPanel>

          <AdmPanel
            title="DDL"
            action={
              <button onClick={copy} className="flex items-center gap-1.5 rounded-lg border border-adm-line px-2.5 py-1.5 text-[10.5px] font-semibold text-adm-muted transition hover:text-adm-text">
                {copied ? <Check className="h-3 w-3 text-adm-green" /> : <Copy className="h-3 w-3" />} نسخ
              </button>
            }
          >
            <pre dir="ltr" className="w-full max-w-full overflow-x-auto rounded-lg bg-adm-bg p-4 text-left">
              <code className="adm-mono text-[10.5px] leading-5 whitespace-pre text-adm-text/85">{toDDL(open)}</code>
            </pre>
          </AdmPanel>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------- API --------------------------------- */

export function ApiSection() {
  const [open, setOpen] = useState<Endpoint>(ENDPOINTS[0]);
  const [copied, setCopied] = useState(false);

  const groups = Array.from(new Set(ENDPOINTS.map((e) => e.group)));

  const curl = `curl -X ${open.method} '${API_BASE}${open.path}' \\
  -H 'Authorization: Bearer <ACCESS_TOKEN>' \\
  -H 'Content-Type: application/json'${
  open.params?.some((p) => p.in === 'body')
    ? ` \\\n  -d '${JSON.stringify(
      Object.fromEntries(open.params.filter((p) => p.in === 'body').map((p) => [p.name, `<${p.type}>`])),
    )}'`
    : ''}`;

  const copy = () => {
    navigator.clipboard?.writeText(curl);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="grid gap-5">
      <AdmHead title="واجهات API" en="REST API · versioned">
        <AdmChip tone="cyan">{API_BASE}</AdmChip>
        <AdmChip tone="green">Bearer JWT</AdmChip>
      </AdmHead>

      <div className="grid gap-3 sm:grid-cols-4">
        <AdmKpi label="نقاط النهاية" value={arn(ENDPOINTS.length)} sub={`${groups.length} مجموعات`} icon={Code2} tone="cyan" />
        <AdmKpi label="المصادقة" value="OAuth2 + OTP" sub="access + refresh" icon={Lock} tone="green" />
        <AdmKpi label="حد المعدل" value="١٢٠٠/دقيقة" sub="لكل منشأة" icon={Globe} tone="amber" />
        <AdmKpi label="رموز الأخطاء" value={arn(ERROR_CODES.length)} sub="موحّدة" icon={ScrollText} tone="red" />
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)]">
        <AdmPanel title="نقاط النهاية" className="h-max">
          <div className="grid max-h-[600px] gap-3 overflow-y-auto">
            {groups.map((g) => (
              <div key={g}>
                <p className="px-1 pb-1.5 text-[9.5px] font-semibold tracking-wide text-adm-muted/70">{g}</p>
                <div className="grid gap-1">
                  {ENDPOINTS.filter((e) => e.group === g).map((e) => (
                    <button
                      key={e.method + e.path}
                      onClick={() => setOpen(e)}
                      className={`flex items-center gap-2 rounded-lg border px-2.5 py-2 text-right transition ${
                        open.path === e.path && open.method === e.method
                          ? 'border-adm-cyan/40 bg-adm-cyan/[0.08]'
                          : 'border-adm-line bg-adm-panel hover:border-adm-cyan/25'
                      }`}
                    >
                      <span className={`adm-mono shrink-0 rounded border px-1.5 py-0.5 text-[9px] font-bold ${METHOD_TONE[e.method]}`} dir="ltr">
                        {e.method}
                      </span>
                      <span className="adm-mono min-w-0 flex-1 truncate text-[10.5px] text-adm-text" dir="ltr">{e.path}</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </AdmPanel>

        <div className="grid min-w-0 gap-4">
          <AdmPanel
            title={open.summary}
            action={
              <span className="flex items-center gap-2">
                <span className={`adm-mono rounded border px-2 py-0.5 text-[10px] font-bold ${METHOD_TONE[open.method]}`} dir="ltr">
                  {open.method}
                </span>
                <AdmChip tone={open.auth === 'public' ? 'muted' : 'green'}>{open.auth === 'public' ? 'عام' : 'Bearer'}</AdmChip>
              </span>
            }
          >
            <p className="adm-mono rounded-lg bg-adm-bg px-3 py-2.5 text-[11.5px] text-adm-cyan" dir="ltr">
              {API_BASE}{open.path}
            </p>
            {open.scope && (
              <p className="mt-2 flex items-center gap-1.5 text-[10.5px] text-adm-muted">
                <Lock className="h-3 w-3" /> يتطلب صلاحية
                <span className="adm-mono text-adm-violet" dir="ltr">{open.scope}</span>
              </p>
            )}

            {open.params && open.params.length > 0 && (
              <div className="mt-4">
                <p className="mb-2 flex items-center gap-1.5 text-[10.5px] font-semibold text-adm-muted">
                  <Filter className="h-3 w-3" /> المعاملات
                </p>
                <AdmTable
                  min={480}
                  head={['المعامل', 'الموضع', 'النوع', 'إلزامي', 'ملاحظة']}
                  rows={open.params.map((p) => [
                    <span className="adm-mono font-semibold text-adm-text" dir="ltr">{p.name}</span>,
                    <AdmChip tone={p.in === 'body' ? 'violet' : p.in === 'path' ? 'amber' : 'cyan'}>{p.in}</AdmChip>,
                    <span className="adm-mono text-[10.5px] text-adm-cyan" dir="ltr">{p.type}</span>,
                    p.required ? <span className="text-adm-green">نعم</span> : <span className="text-adm-muted">لا</span>,
                    <span className="text-[10.5px] text-adm-muted">{p.note ?? '—'}</span>,
                  ])}
                />
              </div>
            )}
          </AdmPanel>

          <div className="grid gap-4 xl:grid-cols-2">
            <AdmPanel
              title="cURL"
              action={
                <button onClick={copy} className="flex items-center gap-1.5 rounded-lg border border-adm-line px-2.5 py-1.5 text-[10.5px] font-semibold text-adm-muted transition hover:text-adm-text">
                  {copied ? <Check className="h-3 w-3 text-adm-green" /> : <Copy className="h-3 w-3" />} نسخ
                </button>
              }
            >
              <pre dir="ltr" className="w-full max-w-full overflow-x-auto rounded-lg bg-adm-bg p-3 text-left">
                <code className="adm-mono text-[10px] leading-5 whitespace-pre text-adm-text/85">{curl}</code>
              </pre>
            </AdmPanel>

            <AdmPanel title="استجابة ٢٠٠" hint="application/json">
              <pre dir="ltr" className="w-full max-w-full overflow-x-auto rounded-lg bg-adm-bg p-3 text-left">
                <code className="adm-mono text-[10px] leading-5 whitespace-pre text-adm-green/85">{open.sample}</code>
              </pre>
            </AdmPanel>
          </div>

          <AdmPanel title="رموز الأخطاء الموحّدة">
            <AdmTable
              min={480}
              head={['الرمز', 'المعرّف', 'الوصف']}
              rows={ERROR_CODES.map((e) => [
                <span className={`adm-mono font-bold ${e.code.startsWith('4') ? 'text-adm-amber' : 'text-adm-red'}`} dir="ltr">{e.code}</span>,
                <span className="adm-mono text-[11px] text-adm-text" dir="ltr">{e.name}</span>,
                <span className="text-adm-muted">{e.desc}</span>,
              ])}
            />
          </AdmPanel>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------ Audit log ------------------------------ */

export function AuditSection() {
  const [q, setQ] = useState('');
  const list = AUDIT_LOGS.filter((a) => !q || a.user.includes(q) || a.action.includes(q) || a.resourceType.includes(q) || a.resourceId.includes(q));

  return (
    <div className="grid gap-5">
      <AdmHead title="سجل التدقيق" en="Audit log · mandatory · immutable">
        <AdmChip tone="red">إلزامي</AdmChip>
        <AdmChip tone="muted">غير قابل للتعديل</AdmChip>
      </AdmHead>

      <div className="grid gap-3 sm:grid-cols-4">
        <AdmKpi label="إجمالي السجلات" value="٩٫٣م" sub="منذ الإطلاق" icon={ScrollText} tone="cyan" />
        <AdmKpi label="اليوم" value={arn(18420)} sub="عبر كل المنشآت" icon={Database} tone="violet" />
        <AdmKpi label="عمليات حساسة" value={arn(64)} sub="حذف · إيقاف · استرداد" icon={Lock} tone="red" />
        <AdmKpi label="مدة الحفظ" value="٧ سنوات" sub="متطلب نظامي" icon={KeyRound} tone="green" />
      </div>

      <AdmPanel
        title="السجل"
        action={
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-2 rounded-lg border border-adm-line bg-adm-bg/60 px-2.5 py-1.5">
              <Search className="h-3 w-3 text-adm-muted" />
              <input value={q} onChange={(e) => setQ(e.target.value)} aria-label="بحث في السجل" placeholder="بحث..." className="w-32 bg-transparent text-[11.5px] outline-none" />
            </div>
            <button className="flex items-center gap-1.5 rounded-lg border border-adm-line px-2.5 py-1.5 text-[10.5px] font-semibold text-adm-muted transition hover:text-adm-text">
              <Download className="h-3 w-3" /> تصدير
            </button>
          </div>
        }
      >
        <AdmTable
          min={1040}
          head={['المعرّف', 'الوقت', 'المستخدم', 'المنشأة', 'الإجراء', 'المورد', 'التغيير', 'IP', 'الجهاز']}
          rows={list.map((a) => [
            <span className="adm-mono text-[10px] text-adm-muted" dir="ltr">{a.id}</span>,
            <span className="adm-mono whitespace-nowrap text-[10.5px] text-adm-muted">{a.at}</span>,
            <span className="whitespace-nowrap font-semibold text-adm-text">{a.user}</span>,
            <span className="whitespace-nowrap text-adm-muted">{a.business}</span>,
            <AdmChip tone={['delete', 'suspend', 'refund'].includes(a.action) ? 'red' : a.action === 'update' ? 'amber' : 'cyan'}>{a.action}</AdmChip>,
            <span className="adm-mono whitespace-nowrap text-[10.5px] text-adm-violet" dir="ltr">{a.resourceType}:{a.resourceId}</span>,
            a.before ? (
              <span className="adm-mono whitespace-nowrap text-[10.5px]" dir="ltr">
                <span className="text-adm-red/80">{a.before}</span>
                <span className="mx-1 text-adm-muted">→</span>
                <span className="text-adm-green">{a.after}</span>
              </span>
            ) : <span className="text-adm-muted">—</span>,
            <span className="adm-mono text-[10px] text-adm-muted" dir="ltr">{a.ip}</span>,
            <span className="adm-mono text-[10px] text-adm-muted" dir="ltr">{a.agent}</span>,
          ])}
        />
      </AdmPanel>

      <AdmPanel title="مثال على قراءة السجل">
        <div className="rounded-lg border border-adm-line bg-adm-bg px-5 py-4">
          <p className="text-[13px] leading-8 text-adm-text">
            المستخدم <span className="font-bold text-adm-cyan">أحمد العتيبي</span>
            <span className="mx-1.5 text-adm-muted">غيّر</span>
            <span className="adm-mono text-adm-violet" dir="ltr">Invoice #10028</span>
          </p>
          <p className="adm-mono mt-2 text-[13px]" dir="ltr">
            <span className="text-adm-red/80">SAR 4,000</span>
            <span className="mx-2 text-adm-muted">→</span>
            <span className="font-bold text-adm-green">SAR 4,500</span>
          </p>
          <p className="adm-mono mt-3 text-[10px] text-adm-muted" dir="ltr">
            2025-08-29T17:42:11Z · 188.55.12.44 · Chrome 141 · macOS
          </p>
        </div>
      </AdmPanel>
    </div>
  );
}
