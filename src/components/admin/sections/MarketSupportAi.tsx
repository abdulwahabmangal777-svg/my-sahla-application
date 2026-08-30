import { useState } from 'react';
import {
  Store, Layers, Star, Flag, MessageSquare, LifeBuoy, ArrowUpCircle,
  Sparkles, Cpu, AlertOctagon, GitBranch, Wrench, ShieldAlert, Clock, Eye,
} from 'lucide-react';
import { AdmBars, AdmChip, AdmHead, AdmKpi, AdmMeter, AdmPanel, AdmTable, AdmTabs } from '../kit';
import { arn, compact } from '../../../lib/admin/tokens';
import {
  MP_CATEGORIES, MP_LISTINGS, MP_REVIEWS, MP_REPORTS,
  TICKETS, COMPLAINTS, ESCALATIONS, CHAT_QUEUE,
  AI_USAGE_TREND, AI_MODELS, AI_ERRORS, PROMPT_VERSIONS, TOOL_CALLS, SAFETY_EVENTS,
} from '../../../lib/admin/data';

/* ---------------------------- Marketplace ---------------------------- */

type MTab = 'listings' | 'categories' | 'reviews' | 'reports';

export function MarketplaceSection() {
  const [tab, setTab] = useState<MTab>('listings');

  return (
    <div className="grid gap-5">
      <AdmHead title="السوق" en="Marketplace · listings · categories · reviews · reports" />

      <div className="grid gap-3 sm:grid-cols-4">
        <AdmKpi label="إعلانات منشورة" value={arn(3518)} sub="من ٤٬٨٢٠ منشأة" icon={Store} tone="cyan" />
        <AdmKpi label="التصنيفات" value={arn(MP_CATEGORIES.length)} sub="٥ مفعّلة" icon={Layers} tone="violet" />
        <AdmKpi label="متوسط التقييم" value="٤٫٦" sub="من ٢٨٬٤٠٠ مراجعة" icon={Star} tone="amber" />
        <AdmKpi label="بلاغات مفتوحة" value={arn(2)} sub="تحتاج مراجعة" icon={Flag} tone="red" />
      </div>

      <AdmTabs<MTab>
        value={tab} onChange={setTab}
        tabs={[
          { id: 'listings', label: 'الإعلانات', badge: MP_LISTINGS.length },
          { id: 'categories', label: 'التصنيفات' },
          { id: 'reviews', label: 'المراجعات' },
          { id: 'reports', label: 'البلاغات', badge: MP_REPORTS.length },
        ]}
      />

      {tab === 'listings' && (
        <AdmPanel title="الإعلانات">
          <AdmTable
            min={760}
            head={['المعرّف', 'المنشأة', 'التصنيف', 'المدينة', 'التقييم', 'المراجعات', 'الحالة']}
            rows={MP_LISTINGS.map((l) => [
              <span className="adm-mono text-[11px] text-adm-muted" dir="ltr">{l.id}</span>,
              <span className="font-semibold text-adm-text">{l.business}</span>,
              <AdmChip>{l.category}</AdmChip>,
              <span className="text-adm-muted">{l.city}</span>,
              <span className="adm-mono text-adm-amber">{l.rating.toLocaleString('ar-EG')}</span>,
              <span className="adm-mono">{arn(l.reviews)}</span>,
              <AdmChip tone={l.status === 'منشور' ? 'green' : l.status === 'محجوب' ? 'red' : 'amber'}>{l.status}</AdmChip>,
            ])}
          />
        </AdmPanel>
      )}

      {tab === 'categories' && (
        <AdmPanel title="تصنيفات السوق">
          <div className="grid gap-3.5">
            {MP_CATEGORIES.map((c) => (
              <AdmMeter
                key={c.name} label={`${c.name}${c.active ? '' : ' (معطّل)'}`}
                right={`${arn(c.listings)} إعلان`} pct={(c.listings / 1240) * 100}
                tone={c.active ? 'cyan' : 'muted'}
              />
            ))}
          </div>
        </AdmPanel>
      )}

      {tab === 'reviews' && (
        <AdmPanel title="أحدث المراجعات">
          <div className="grid gap-2">
            {MP_REVIEWS.map((r, i) => (
              <div key={i} className={`rounded-lg border px-4 py-3 ${r.flagged ? 'border-adm-red/30 bg-adm-red/[0.06]' : 'border-adm-line bg-adm-panel'}`}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[12.5px] font-semibold text-adm-text">{r.business}</span>
                  <span className="flex items-center gap-2">
                    <span className="adm-mono text-[11px] text-adm-amber">{'★'.repeat(r.stars)}</span>
                    {r.flagged && <AdmChip tone="red">مُبلّغ عنها</AdmChip>}
                  </span>
                </div>
                <p className="mt-1.5 text-[11.5px] leading-6 text-adm-muted">«{r.text}»</p>
                <p className="adm-mono mt-1 text-[9.5px] text-adm-muted/70">{r.author} · {r.at}</p>
              </div>
            ))}
          </div>
        </AdmPanel>
      )}

      {tab === 'reports' && (
        <AdmPanel title="البلاغات">
          <AdmTable
            min={620}
            head={['المعرّف', 'الهدف', 'النوع', 'المُبلّغ', 'الوقت', 'الحالة']}
            rows={MP_REPORTS.map((r) => [
              <span className="adm-mono text-[11px]" dir="ltr">{r.id}</span>,
              <span className="font-semibold text-adm-text">{r.target}</span>,
              <AdmChip tone="amber">{r.type}</AdmChip>,
              <span className="text-adm-muted">{r.by}</span>,
              <span className="adm-mono text-[10.5px] text-adm-muted">{r.at}</span>,
              <AdmChip tone={r.status === 'مفتوح' ? 'red' : r.status === 'مغلق' ? 'green' : 'amber'}>{r.status}</AdmChip>,
            ])}
          />
        </AdmPanel>
      )}
    </div>
  );
}

/* ------------------------------ Support ------------------------------ */

type STab = 'tickets' | 'chat' | 'complaints' | 'escalations';

export function SupportSection() {
  const [tab, setTab] = useState<STab>('tickets');
  const open = TICKETS.filter((t) => t.status !== 'مغلقة').length;

  return (
    <div className="grid gap-5">
      <AdmHead title="الدعم" en="Support · tickets · chat · complaints · escalations" />

      <div className="grid gap-3 sm:grid-cols-4">
        <AdmKpi label="تذاكر مفتوحة" value={arn(open)} sub="من ٥ إجمالاً" icon={LifeBuoy} tone="cyan" />
        <AdmKpi label="متوسط أول رد" value="١٨ دقيقة" delta="٪١٢− أسرع" up icon={Clock} tone="green" />
        <AdmKpi label="محادثات بالانتظار" value={arn(CHAT_QUEUE.length)} sub="٢ بلا وكيل" icon={MessageSquare} tone="amber" />
        <AdmKpi label="تصعيدات نشطة" value={arn(ESCALATIONS.length)} sub="١ بمستوى P1" icon={ArrowUpCircle} tone="red" />
      </div>

      <AdmTabs<STab>
        value={tab} onChange={setTab}
        tabs={[
          { id: 'tickets', label: 'التذاكر', badge: TICKETS.length },
          { id: 'chat', label: 'المحادثات', badge: CHAT_QUEUE.length },
          { id: 'complaints', label: 'الشكاوى', badge: COMPLAINTS.length },
          { id: 'escalations', label: 'التصعيد', badge: ESCALATIONS.length },
        ]}
      />

      {tab === 'tickets' && (
        <AdmPanel title="طابور التذاكر">
          <AdmTable
            min={940}
            head={['المعرّف', 'الموضوع', 'المنشأة', 'القناة', 'الأولوية', 'الوكيل', 'SLA', 'الحالة']}
            rows={TICKETS.map((t) => [
              <span className="adm-mono text-[11px]" dir="ltr">{t.id}</span>,
              <span className="font-semibold text-adm-text">{t.subject}</span>,
              <span className="text-adm-muted">{t.business}</span>,
              <AdmChip>{t.channel}</AdmChip>,
              <AdmChip tone={t.priority === 'عاجل' ? 'red' : t.priority === 'مرتفع' ? 'amber' : 'muted'}>{t.priority}</AdmChip>,
              <span className="text-adm-muted">{t.agent}</span>,
              <span className={`adm-mono text-[10.5px] ${t.sla.includes('٥٢') || t.sla.includes('١ ساعة') ? 'text-adm-red' : 'text-adm-muted'}`}>{t.sla}</span>,
              <AdmChip tone={t.status === 'مغلقة' ? 'green' : t.status === 'مفتوحة' ? 'red' : 'amber'}>{t.status}</AdmChip>,
            ])}
          />
        </AdmPanel>
      )}

      {tab === 'chat' && (
        <AdmPanel title="طابور المحادثات المباشرة" hint="live chat">
          <div className="grid gap-2">
            {CHAT_QUEUE.map((c) => (
              <div key={c.name} className="flex flex-wrap items-center gap-3 rounded-lg border border-adm-line bg-adm-panel px-4 py-3">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-adm-cyan/12 text-[11px] font-bold text-adm-cyan">
                  {c.name.slice(0, 1)}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[12.5px] font-semibold text-adm-text">{c.name}</p>
                  <p className="truncate text-[11px] text-adm-muted">«{c.last}» · {c.business}</p>
                </div>
                <AdmChip tone={c.agent === 'غير معيّن' ? 'red' : 'green'}>{c.agent}</AdmChip>
                <span className="adm-mono text-[11px] text-adm-amber">{c.wait}</span>
              </div>
            ))}
          </div>
        </AdmPanel>
      )}

      {tab === 'complaints' && (
        <AdmPanel title="الشكاوى">
          <AdmTable
            min={640}
            head={['المعرّف', 'المنشأة', 'الموضوع', 'الخطورة', 'الحالة', 'الوقت']}
            rows={COMPLAINTS.map((c) => [
              <span className="adm-mono text-[11px]" dir="ltr">{c.id}</span>,
              <span className="font-semibold text-adm-text">{c.business}</span>,
              <span className="text-adm-muted">{c.about}</span>,
              <AdmChip tone={c.severity === 'عالٍ' ? 'red' : c.severity === 'مرتفع' ? 'amber' : 'muted'}>{c.severity}</AdmChip>,
              <AdmChip tone={c.status === 'مصعّدة' ? 'red' : 'amber'}>{c.status}</AdmChip>,
              <span className="adm-mono text-[10.5px] text-adm-muted">{c.at}</span>,
            ])}
          />
        </AdmPanel>
      )}

      {tab === 'escalations' && (
        <AdmPanel title="التصعيدات">
          <div className="grid gap-2">
            {ESCALATIONS.map((e) => (
              <div key={e.id} className={`rounded-lg border px-4 py-3 ${e.level === 'P1' ? 'border-adm-red/40 bg-adm-red/[0.07]' : 'border-adm-amber/30 bg-adm-amber/[0.05]'}`}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="flex items-center gap-2">
                    <AdmChip tone={e.level === 'P1' ? 'red' : 'amber'}>{e.level}</AdmChip>
                    <span className="adm-mono text-[11px] text-adm-muted" dir="ltr">{e.id} ← {e.ticket}</span>
                  </span>
                  <span className="adm-mono text-[10.5px] text-adm-muted">عمر: {e.age}</span>
                </div>
                <p className="mt-2 text-[12.5px] text-adm-text">{e.reason}</p>
                <p className="mt-1 text-[10.5px] text-adm-muted">مُحال إلى {e.to} · المسؤول: {e.owner}</p>
              </div>
            ))}
          </div>
        </AdmPanel>
      )}
    </div>
  );
}

/* -------------------------------- AI -------------------------------- */

type ATab = 'usage' | 'tokens' | 'errors' | 'prompts' | 'tools' | 'safety';

export function AiSection() {
  const [tab, setTab] = useState<ATab>('usage');
  const totalTokens = AI_MODELS.reduce((s, m) => s + m.inTok + m.outTok, 0);
  const totalCost = AI_MODELS.reduce((s, m) => s + m.cost, 0);

  return (
    <div className="grid gap-5">
      <AdmHead title="الذكاء الاصطناعي" en="AI · usage · tokens · errors · prompts · tools · safety" />

      <div className="grid gap-3 sm:grid-cols-4">
        <AdmKpi label="الطلبات (٧ أيام)" value={arn(186400)} delta="٪١٨+" up icon={Sparkles} tone="violet" />
        <AdmKpi label="التوكنز المستهلكة" value={compact(totalTokens)} sub="إدخال + إخراج" icon={Cpu} tone="cyan" />
        <AdmKpi label="التكلفة (شهر)" value={`${arn(totalCost)} ر.س`} sub="٣ نماذج" icon={Cpu} tone="amber" />
        <AdmKpi label="أخطاء النماذج" value={arn(25)} sub="٪٠٫٠١ من الطلبات" icon={AlertOctagon} tone="red" />
      </div>

      <AdmTabs<ATab>
        value={tab} onChange={setTab}
        tabs={[
          { id: 'usage', label: 'الاستخدام' },
          { id: 'tokens', label: 'التوكنز' },
          { id: 'errors', label: 'الأخطاء', badge: AI_ERRORS.length },
          { id: 'prompts', label: 'إصدارات الموجّهات' },
          { id: 'tools', label: 'استدعاء الأدوات' },
          { id: 'safety', label: 'أحداث السلامة', badge: SAFETY_EVENTS.length },
        ]}
      />

      {tab === 'usage' && (
        <AdmPanel title="الطلبات خلال الأسبوع" hint="requests">
          <AdmBars data={AI_USAGE_TREND} tone="violet" unit="k" />
        </AdmPanel>
      )}

      {tab === 'tokens' && (
        <AdmPanel title="استهلاك التوكنز حسب النموذج">
          <AdmTable
            min={720}
            head={['النموذج', 'الطلبات', 'توكنز الإدخال', 'توكنز الإخراج', 'التكلفة', 'p95']}
            rows={AI_MODELS.map((m) => [
              <span className="adm-mono font-semibold text-adm-cyan" dir="ltr">{m.model}</span>,
              <span className="adm-mono">{arn(m.requests)}</span>,
              <span className="adm-mono text-adm-muted">{compact(m.inTok)}</span>,
              <span className="adm-mono text-adm-muted">{compact(m.outTok)}</span>,
              <span className="adm-mono text-adm-amber">{arn(m.cost)} ر.س</span>,
              <span className="adm-mono text-[10.5px] text-adm-muted">{m.p95}</span>,
            ])}
          />
        </AdmPanel>
      )}

      {tab === 'errors' && (
        <AdmPanel title="أخطاء الذكاء الاصطناعي">
          <AdmTable
            min={640}
            head={['الوقت', 'الرمز', 'النموذج', 'المنشأة', 'التكرار']}
            rows={AI_ERRORS.map((e, i) => [
              <span key={i} className="adm-mono whitespace-nowrap text-[10.5px] text-adm-muted">{e.at}</span>,
              <AdmChip tone="red">{e.code}</AdmChip>,
              <span className="adm-mono text-[11px]" dir="ltr">{e.model}</span>,
              <span className="text-adm-muted">{e.business}</span>,
              <span className="adm-mono">{arn(e.count)}</span>,
            ])}
          />
        </AdmPanel>
      )}

      {tab === 'prompts' && (
        <AdmPanel title="إصدارات الموجّهات" hint="prompt versions">
          <AdmTable
            min={680}
            head={['الإصدار', 'الموجّه', 'نُشر', 'حصة الحركة', 'الحالة', '']}
            rows={PROMPT_VERSIONS.map((p) => [
              <span className="adm-mono font-bold text-adm-cyan" dir="ltr">{p.version}</span>,
              <span className="font-semibold text-adm-text">{p.name}</span>,
              <span className="adm-mono text-[10.5px] text-adm-muted">{p.deployed}</span>,
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-16 overflow-hidden rounded-full bg-white/8">
                  <span className="block h-full rounded-full bg-adm-violet" style={{ width: `${p.traffic}%` }} />
                </span>
                <span className="adm-mono text-[10.5px]">٪{arn(p.traffic)}</span>
              </span>,
              <AdmChip tone={p.status === 'نشط' ? 'green' : p.status === 'تجريبي' ? 'amber' : 'muted'}>{p.status}</AdmChip>,
              <button className="flex items-center gap-1 text-[10.5px] font-semibold text-adm-cyan hover:underline">
                <GitBranch className="h-3 w-3" /> مقارنة
              </button>,
            ])}
          />
        </AdmPanel>
      )}

      {tab === 'tools' && (
        <AdmPanel title="استدعاءات الأدوات" hint="tool calls">
          <AdmTable
            min={620}
            head={['الأداة', 'الاستدعاءات', 'نسبة النجاح', 'متوسط الزمن', '']}
            rows={TOOL_CALLS.map((t) => [
              <span className="adm-mono font-semibold text-adm-text" dir="ltr">{t.tool}</span>,
              <span className="adm-mono">{arn(t.calls)}</span>,
              <span className={`adm-mono ${t.success < 98 ? 'text-adm-amber' : 'text-adm-green'}`}>٪{t.success.toLocaleString('ar-EG')}</span>,
              <span className="adm-mono text-[10.5px] text-adm-muted">{t.avg}</span>,
              <Wrench className="h-3.5 w-3.5 text-adm-muted" />,
            ])}
          />
        </AdmPanel>
      )}

      {tab === 'safety' && (
        <AdmPanel title="أحداث السلامة" hint="safety events">
          <div className="grid gap-2">
            {SAFETY_EVENTS.map((s, i) => (
              <div key={i} className={`flex items-start gap-3 rounded-lg border px-4 py-3 ${
                s.severity === 'high' ? 'border-adm-red/35 bg-adm-red/[0.07]'
                  : s.severity === 'medium' ? 'border-adm-amber/30 bg-adm-amber/[0.05]'
                    : 'border-adm-line bg-adm-panel'
              }`}>
                <ShieldAlert className={`mt-0.5 h-4 w-4 shrink-0 ${
                  s.severity === 'high' ? 'text-adm-red' : s.severity === 'medium' ? 'text-adm-amber' : 'text-adm-muted'
                }`} />
                <div className="min-w-0 flex-1">
                  <p className="adm-mono text-[11px] font-semibold text-adm-text" dir="ltr">{s.type}</p>
                  <p className="mt-1 text-[11.5px] leading-5 text-adm-muted">{s.detail}</p>
                </div>
                <span className="adm-mono shrink-0 text-[9.5px] text-adm-muted">{s.at}</span>
              </div>
            ))}
          </div>
          <p className="mt-3 flex items-center gap-1.5 text-[10.5px] text-adm-muted">
            <Eye className="h-3 w-3" /> كل حدث يُسجَّل في ai_tool_calls و audit_logs للمراجعة.
          </p>
        </AdmPanel>
      )}
    </div>
  );
}
