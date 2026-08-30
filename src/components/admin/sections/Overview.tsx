import {
  Building2, CheckCircle2, UserPlus, CircleDollarSign, TrendingDown,
  ShoppingBag, Wallet, Sparkles, AlertOctagon, Activity,
} from 'lucide-react';
import {
  AdmBars, AdmChip, AdmHead, AdmKpi, AdmMeter, AdmPanel, AdmTable, StatusDot,
} from '../kit';
import { arn, compact, sar } from '../../../lib/admin/tokens';
import {
  ADMIN_KPIS, API_HEALTH, MRR_TREND, PLAN_SPLIT, SECTOR_SPLIT, SIGNUP_TREND, AUDIT_LOGS,
} from '../../../lib/admin/data';

export default function Overview({ roleName }: { roleName: string }) {
  const totalBiz = SECTOR_SPLIT.reduce((s, x) => s + x.count, 0);

  return (
    <div className="grid gap-5">
      <AdmHead title="لوحة المنصة" en="Platform Command · SAHLA Admin">
        <AdmChip tone="cyan">{roleName}</AdmChip>
        <AdmChip tone="green">آخر تحديث: الآن</AdmChip>
      </AdmHead>

      {/* KPI grid */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        <AdmKpi label="إجمالي المنشآت" value={arn(ADMIN_KPIS.totalBusinesses)} delta="٪٦+ هذا الشهر" up icon={Building2} tone="cyan" />
        <AdmKpi label="المنشآت النشطة" value={arn(ADMIN_KPIS.activeBusinesses)} sub="٪٨٢ من الإجمالي" icon={CheckCircle2} tone="green" />
        <AdmKpi label="تسجيلات جديدة" value={arn(ADMIN_KPIS.newRegistrations)} delta="٪١٤+ هذا الأسبوع" up icon={UserPlus} tone="violet" />
        <AdmKpi label="الإيراد الشهري MRR" value={sar(ADMIN_KPIS.mrr)} delta="٪١١+" up icon={CircleDollarSign} tone="amber" />
        <AdmKpi label="معدل التسرّب Churn" value={`٪${ADMIN_KPIS.churn.toLocaleString('ar-EG')}`} delta="٪٠٫٣− عن يوليو" up={false} icon={TrendingDown} tone="red" />
        <AdmKpi label="الطلبات (٣٠ يوماً)" value={arn(ADMIN_KPIS.orders)} delta="٪٩+" up icon={ShoppingBag} tone="cyan" />
        <AdmKpi label="GMV (٣٠ يوماً)" value={`${compact(ADMIN_KPIS.gmv)} ر.س`} delta="٪١٧+" up icon={Wallet} tone="green" />
        <AdmKpi label="استهلاك الذكاء الاصطناعي" value={arn(ADMIN_KPIS.aiUsage)} sub="طلب هذا الأسبوع" icon={Sparkles} tone="violet" />
        <AdmKpi label="أخطاء API (٢٤س)" value={arn(ADMIN_KPIS.apiErrors)} delta="٪٢٢− عن الأمس" up icon={AlertOctagon} tone="red" />
        <AdmKpi label="جاهزية الخدمات" value="٪٩٩٫٩٤" sub="٦ خدمات · ٢ متدهورة" icon={Activity} tone="amber" />
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <AdmPanel title="نمو الإيراد الشهري المتكرر" hint="MRR · ر.س">
          <AdmBars data={MRR_TREND.map((m) => ({ label: m.label, value: m.value }))} tone="amber" unit="k" />
        </AdmPanel>
        <AdmPanel title="التسجيلات هذا الأسبوع" hint="new signups">
          <AdmBars data={SIGNUP_TREND} tone="violet" />
        </AdmPanel>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <AdmPanel title="التوزيع حسب الباقة">
          <div className="grid gap-3.5">
            {PLAN_SPLIT.map((p) => (
              <AdmMeter
                key={p.plan}
                label={p.plan}
                right={`${arn(p.count)} · ${p.mrr ? sar(p.mrr) : 'مجاني'}`}
                pct={(p.count / 2210) * 100}
                tone={p.tone}
              />
            ))}
          </div>
        </AdmPanel>

        <AdmPanel title="التوزيع حسب القطاع">
          <div className="grid gap-3.5">
            {SECTOR_SPLIT.map((s) => (
              <AdmMeter key={s.name} label={s.name} right={`${arn(s.count)} · ٪${Math.round((s.count / totalBiz) * 100)}`} pct={(s.count / 1610) * 100} tone="cyan" />
            ))}
          </div>
        </AdmPanel>

        <AdmPanel title="صحة الخدمات" hint="live">
          <div className="grid gap-2">
            {API_HEALTH.map((s) => (
              <div key={s.service} className="flex items-center justify-between gap-2 rounded-lg bg-adm-bg/60 px-3 py-2">
                <span className="flex min-w-0 items-center gap-2">
                  <StatusDot tone={s.status === 'healthy' ? 'green' : 'amber'} pulse={s.status !== 'healthy'} />
                  <span className="adm-mono truncate text-[10.5px] text-adm-text" dir="ltr">{s.service}</span>
                </span>
                <span className="adm-mono shrink-0 text-[10px] text-adm-muted">{s.p95}</span>
              </div>
            ))}
          </div>
        </AdmPanel>
      </div>

      <AdmPanel title="أحدث ما جرى على المنصة" hint="audit stream">
        <AdmTable
          min={720}
          head={['الوقت', 'المستخدم', 'الإجراء', 'المورد', 'التغيير']}
          rows={AUDIT_LOGS.slice(0, 5).map((a) => [
            <span className="adm-mono whitespace-nowrap text-[10.5px] text-adm-muted">{a.at}</span>,
            <span className="whitespace-nowrap font-semibold text-adm-text">{a.user}</span>,
            <AdmChip tone={a.action === 'delete' || a.action === 'suspend' ? 'red' : a.action === 'update' ? 'amber' : 'cyan'}>{a.action}</AdmChip>,
            <span className="adm-mono text-[10.5px] text-adm-muted" dir="ltr">{a.resourceType}:{a.resourceId}</span>,
            a.before ? (
              <span className="adm-mono text-[10.5px]" dir="ltr">
                <span className="text-adm-red/80">{a.before}</span>
                <span className="mx-1 text-adm-muted">→</span>
                <span className="text-adm-green">{a.after}</span>
              </span>
            ) : <span className="text-adm-muted">—</span>,
          ])}
        />
      </AdmPanel>
    </div>
  );
}
