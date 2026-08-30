import { useState } from 'react';
import {
  Server, ScrollText, Timer, Plug, Activity, RotateCw,
  ShieldCheck, Check, X, ArrowLeft, Users, Layers, Zap,
} from 'lucide-react';
import { AdmChip, AdmHead, AdmKpi, AdmPanel, AdmTable, AdmTabs, StatusDot } from '../kit';
import { arn } from '../../../lib/admin/tokens';
import { API_HEALTH, SYSTEM_LOGS, JOBS, WEBHOOKS, INTEGRATIONS } from '../../../lib/admin/data';
import {
  BUSINESS_ROLES, MATRIX, PLATFORM_MATRIX, PLATFORM_RESOURCES, PLATFORM_ROLES, RESOURCES,
} from '../../../lib/admin/rbac';

/* ------------------------------- System ------------------------------- */

type SysTab = 'health' | 'logs' | 'jobs' | 'webhooks' | 'integrations';

export function SystemSection() {
  const [tab, setTab] = useState<SysTab>('health');

  return (
    <div className="grid gap-5">
      <AdmHead title="النظام" en="System · API health · logs · jobs · webhooks · integrations" />

      <div className="grid gap-3 sm:grid-cols-4">
        <AdmKpi label="جاهزية المنصة" value="٪٩٩٫٩٤" sub="آخر ٣٠ يوماً" icon={Activity} tone="green" />
        <AdmKpi label="خدمات متدهورة" value={arn(2)} sub="zatca · invoice" icon={Server} tone="amber" />
        <AdmKpi label="أخطاء (٢٤س)" value={arn(37)} sub="٪٠٫٠٢ من الطلبات" icon={ScrollText} tone="red" />
        <AdmKpi label="مهام مجدولة" value={arn(JOBS.length)} sub="١ بفشل جزئي" icon={Timer} tone="cyan" />
      </div>

      <AdmTabs<SysTab>
        value={tab} onChange={setTab}
        tabs={[
          { id: 'health', label: 'صحة API' },
          { id: 'logs', label: 'السجلات', badge: SYSTEM_LOGS.length },
          { id: 'jobs', label: 'المهام', badge: JOBS.length },
          { id: 'webhooks', label: 'Webhooks', badge: WEBHOOKS.length },
          { id: 'integrations', label: 'التكاملات' },
        ]}
      />

      {tab === 'health' && (
        <AdmPanel title="صحة الخدمات" hint="live · KSA-CENTRAL-1">
          <AdmTable
            min={660}
            head={['الخدمة', 'الجاهزية', 'p95', 'طلبات/دقيقة', 'الحالة']}
            rows={API_HEALTH.map((s) => [
              <span className="adm-mono font-semibold text-adm-text" dir="ltr">{s.service}</span>,
              <span className="adm-mono">٪{s.uptime.toLocaleString('ar-EG')}</span>,
              <span className={`adm-mono ${s.status !== 'healthy' ? 'text-adm-amber' : 'text-adm-muted'}`}>{s.p95}</span>,
              <span className="adm-mono">{arn(s.rpm)}</span>,
              <span className="flex items-center gap-2">
                <StatusDot tone={s.status === 'healthy' ? 'green' : 'amber'} pulse={s.status !== 'healthy'} />
                <span className="adm-mono text-[10.5px]" dir="ltr">{s.status}</span>
              </span>,
            ])}
          />
        </AdmPanel>
      )}

      {tab === 'logs' && (
        <AdmPanel title="سجلات النظام" hint="tail -f">
          <div className="grid gap-1 rounded-lg bg-adm-bg p-3">
            {SYSTEM_LOGS.map((l, i) => (
              <div key={i} className="flex items-start gap-3 rounded px-2 py-1.5 transition hover:bg-white/[0.03]">
                <span className="adm-mono shrink-0 text-[10.5px] text-adm-muted">{l.at}</span>
                <span className={`adm-mono w-12 shrink-0 text-[10px] font-bold uppercase ${
                  l.level === 'error' ? 'text-adm-red' : l.level === 'warn' ? 'text-adm-amber' : 'text-adm-cyan'
                }`} dir="ltr">{l.level}</span>
                <span className="adm-mono shrink-0 text-[10.5px] text-adm-violet" dir="ltr">{l.service}</span>
                <span className="adm-mono min-w-0 flex-1 text-[10.5px] break-words text-adm-text/80" dir="ltr">{l.msg}</span>
              </div>
            ))}
          </div>
        </AdmPanel>
      )}

      {tab === 'jobs' && (
        <AdmPanel title="المهام المجدولة" hint="cron">
          <AdmTable
            min={720}
            head={['المهمة', 'الجدولة', 'آخر تشغيل', 'المدة', 'الحالة', '']}
            rows={JOBS.map((j) => [
              <span className="adm-mono font-semibold text-adm-text" dir="ltr">{j.name}</span>,
              <span className="text-adm-muted">{j.schedule}</span>,
              <span className="adm-mono text-[10.5px] text-adm-muted">{j.last}</span>,
              <span className="adm-mono text-[10.5px]">{j.duration}</span>,
              <AdmChip tone={j.status === 'ناجح' ? 'green' : 'amber'}>{j.status}</AdmChip>,
              <button className="flex items-center gap-1 text-[10.5px] font-semibold text-adm-cyan hover:underline">
                <RotateCw className="h-3 w-3" /> إعادة
              </button>,
            ])}
          />
        </AdmPanel>
      )}

      {tab === 'webhooks' && (
        <AdmPanel title="Webhooks" hint="outbound">
          <AdmTable
            min={820}
            head={['الوجهة', 'الحدث', 'المنشأة', 'نسبة النجاح', 'آخر إرسال', 'الحالة']}
            rows={WEBHOOKS.map((w) => [
              <span className="adm-mono block max-w-[240px] truncate text-[10.5px] text-adm-text" dir="ltr">{w.url}</span>,
              <AdmChip tone="violet">{w.event}</AdmChip>,
              <span className="text-adm-muted">{w.business}</span>,
              <span className={`adm-mono ${w.success < 95 ? 'text-adm-amber' : 'text-adm-green'}`}>٪{w.success.toLocaleString('ar-EG')}</span>,
              <span className="adm-mono text-[10.5px] text-adm-muted">{w.last}</span>,
              <AdmChip tone={w.status === 'نشط' ? 'green' : 'amber'}>{w.status}</AdmChip>,
            ])}
          />
        </AdmPanel>
      )}

      {tab === 'integrations' && (
        <AdmPanel title="التكاملات">
          <div className="grid gap-2 sm:grid-cols-2">
            {INTEGRATIONS.map((i) => (
              <div key={i.name} className="flex items-start gap-3 rounded-lg border border-adm-line bg-adm-panel px-4 py-3">
                <Plug className={`mt-0.5 h-4 w-4 shrink-0 ${i.status === 'متصل' ? 'text-adm-green' : 'text-adm-muted'}`} />
                <div className="min-w-0 flex-1">
                  <p className="text-[12.5px] font-semibold text-adm-text">{i.name}</p>
                  <p className="mt-0.5 text-[10.5px] text-adm-muted">{i.kind} · {arn(i.businesses)} منشأة</p>
                </div>
                <AdmChip tone={i.status === 'متصل' ? 'green' : 'muted'}>{i.status}</AdmChip>
              </div>
            ))}
          </div>
        </AdmPanel>
      )}
    </div>
  );
}

/* -------------------------------- RBAC -------------------------------- */

export function RbacSection() {
  const [scope, setScope] = useState<'business' | 'platform'>('business');
  const roles = scope === 'platform' ? PLATFORM_ROLES : BUSINESS_ROLES;
  const resources = scope === 'platform' ? PLATFORM_RESOURCES : RESOURCES;
  const matrix = scope === 'platform' ? PLATFORM_MATRIX : MATRIX;
  const [focus, setFocus] = useState(scope === 'platform' ? 'admin' : 'cashier');

  const setScopeSafe = (s: 'business' | 'platform') => {
    setScope(s);
    setFocus(s === 'platform' ? 'admin' : 'cashier');
  };

  const focusRole = roles.find((r) => r.id === focus) ?? roles[0];
  const grants = matrix[focusRole.id] ?? {};

  return (
    <div className="grid gap-5">
      <AdmHead title="الأدوار والصلاحيات" en="RBAC · Role → Permissions → Resources → Actions" />

      {/* Chain diagram */}
      <AdmPanel title="نموذج التحكم بالوصول" hint="deny by default">
        <div className="flex flex-wrap items-center gap-2">
          {[
            { i: Users, l: 'Role', d: 'الدور' },
            { i: ShieldCheck, l: 'Permissions', d: 'الصلاحيات' },
            { i: Layers, l: 'Resources', d: 'الموارد' },
            { i: Zap, l: 'Actions', d: 'الإجراءات' },
          ].map((s, i, arr) => (
            <div key={s.l} className="flex items-center gap-2">
              <div className="rounded-lg border border-adm-line bg-adm-panel px-4 py-2.5">
                <s.i className="h-3.5 w-3.5 text-adm-cyan" />
                <p className="adm-mono mt-1.5 text-[11px] font-bold text-adm-text" dir="ltr">{s.l}</p>
                <p className="text-[9.5px] text-adm-muted">{s.d}</p>
              </div>
              {i < arr.length - 1 && <ArrowLeft className="h-3.5 w-3.5 text-adm-muted" />}
            </div>
          ))}
        </div>
        <p className="mt-3 text-[11.5px] leading-6 text-adm-muted">
          كل صلاحية بصيغة <span className="adm-mono text-adm-cyan" dir="ltr">resource.action</span>.
          ما لا يُمنح صراحةً يُرفض تلقائياً — لا توجد صلاحيات ضمنية.
        </p>
      </AdmPanel>

      <div className="flex flex-wrap gap-1 rounded-xl border border-adm-line bg-adm-panel p-1">
        {[
          { id: 'business' as const, label: 'أدوار المنشأة' },
          { id: 'platform' as const, label: 'أدوار المنصة' },
        ].map((s) => (
          <button
            key={s.id} onClick={() => setScopeSafe(s.id)}
            className={`rounded-lg px-4 py-2 text-[12px] font-semibold transition ${
              scope === s.id ? 'bg-adm-cyan text-adm-bg' : 'text-adm-muted hover:text-adm-text'
            }`}
          >{s.label}</button>
        ))}
      </div>

      {/* Matrix */}
      <AdmPanel title={`مصفوفة الصلاحيات — ${scope === 'platform' ? 'المنصة' : 'المنشأة'}`} hint="✓ مسموح · ✕ ممنوع">
        <div className="w-full max-w-full overflow-x-auto">
          <table className="w-full text-[11.5px]" style={{ minWidth: 760 }}>
            <thead>
              <tr>
                <th className="sticky right-0 z-10 bg-adm-panel px-3 py-2 text-right text-[10.5px] font-semibold text-adm-muted">
                  الصلاحية
                </th>
                {roles.map((r) => (
                  <th key={r.id} className="px-2 py-2 text-center">
                    <button
                      onClick={() => setFocus(r.id)}
                      className={`adm-mono block w-full rounded px-1 py-1 text-[9.5px] transition ${
                        focus === r.id ? 'bg-adm-cyan/15 text-adm-cyan' : 'text-adm-muted hover:text-adm-text'
                      }`}
                      dir="ltr"
                    >{r.name.replace(' Admin', '')}</button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {resources.flatMap((res) =>
                res.actions.map((a, ai) => {
                  const key = `${res.key}.${a}`;
                  return (
                    <tr key={key} className="border-t border-adm-line/50">
                      <td className="sticky right-0 z-10 bg-adm-panel px-3 py-1.5">
                        <span className="adm-mono text-[10.5px] text-adm-text" dir="ltr">{key}</span>
                        {ai === 0 && <span className="mr-2 text-[9.5px] text-adm-muted">{res.ar}</span>}
                      </td>
                      {roles.map((r) => {
                        const ok = matrix[r.id]?.[key] === true;
                        return (
                          <td key={r.id} className="px-2 py-1.5 text-center">
                            <span className={`inline-grid h-5 w-5 place-items-center rounded ${
                              ok ? 'bg-adm-green/15 text-adm-green' : 'bg-adm-red/10 text-adm-red/50'
                            }`}>
                              {ok ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />}
                            </span>
                          </td>
                        );
                      })}
                    </tr>
                  );
                }),
              )}
            </tbody>
          </table>
        </div>
      </AdmPanel>

      {/* Focused role — the "Cashier" example from the spec */}
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <AdmPanel title="الأدوار" hint={`${arn(roles.length)} أدوار`}>
          <div className="grid gap-1.5">
            {roles.map((r) => (
              <button
                key={r.id} onClick={() => setFocus(r.id)}
                className={`rounded-lg border px-3 py-2.5 text-right transition ${
                  focus === r.id ? 'border-adm-cyan/40 bg-adm-cyan/[0.08]' : 'border-adm-line bg-adm-panel hover:border-adm-cyan/25'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[12.5px] font-semibold text-adm-text">{r.ar}</span>
                  <AdmChip tone={focus === r.id ? 'cyan' : 'muted'}>{arn(r.users)}</AdmChip>
                </div>
                <p className="adm-mono mt-0.5 text-[9.5px] text-adm-muted" dir="ltr">{r.name}</p>
              </button>
            ))}
          </div>
        </AdmPanel>

        <AdmPanel title={`صلاحيات: ${focusRole.ar}`} hint={focusRole.name}>
          <p className="mb-3 text-[11.5px] leading-6 text-adm-muted">{focusRole.desc}</p>
          <div className="grid gap-1.5 rounded-lg bg-adm-bg p-3">
            {Object.entries(grants).map(([k, v]) => (
              <div key={k} className="flex items-center justify-between gap-3 px-1 py-0.5">
                <span className="adm-mono text-[11px] text-adm-text/85" dir="ltr">{k}</span>
                <span className={`adm-mono text-[11px] font-bold ${v ? 'text-adm-green' : 'text-adm-red/70'}`} dir="ltr">
                  = {String(v)}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-3 text-[10.5px] text-adm-muted">
            هذه القيم تُقرأ من <span className="adm-mono text-adm-cyan" dir="ltr">role_permissions</span> وتُطبَّق في الواجهة والـ API معاً.
          </p>
        </AdmPanel>
      </div>
    </div>
  );
}
