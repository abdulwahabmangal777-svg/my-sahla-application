import { useState } from 'react';
import {
  Users, ShieldCheck, KeyRound, Monitor, AlertTriangle, Search,
  CreditCard, RefreshCcw, Ticket, XCircle, CircleDollarSign, Repeat, Lock,
} from 'lucide-react';
import { AdmBtn, AdmChip, AdmHead, AdmKpi, AdmPanel, AdmTable, AdmTabs } from '../kit';
import { arn, sar } from '../../../lib/admin/tokens';
import {
  ADMIN_USERS, LOGIN_HISTORY, SESSIONS, SECURITY_EVENTS,
  SUBSCRIPTIONS, ADMIN_PAYMENTS, REFUNDS, COUPONS, FAILED_PAYMENTS,
} from '../../../lib/admin/data';
import { can } from '../../../lib/admin/rbac';

/* ------------------------------- Users ------------------------------- */

type UTab = 'users' | 'roles' | 'logins' | 'sessions' | 'security';

export function UsersSection({ role }: { role: string }) {
  const [tab, setTab] = useState<UTab>('users');
  const [q, setQ] = useState('');
  const mayManage = can(role, 'users.manage', 'platform');

  const list = ADMIN_USERS.filter((u) => !q || u.name.includes(q) || u.email.includes(q) || u.role.includes(q));

  return (
    <div className="grid gap-5">
      <AdmHead title="المستخدمون" en="Users · roles · login history · sessions · security" />

      <div className="grid gap-3 sm:grid-cols-4">
        <AdmKpi label="إجمالي المستخدمين" value={arn(29410)} sub="منصة + منشآت" icon={Users} tone="cyan" />
        <AdmKpi label="موظفو المنصة" value={arn(30)} sub="٧ أدوار" icon={ShieldCheck} tone="violet" />
        <AdmKpi label="جلسات نشطة" value={arn(4128)} sub="الآن" icon={Monitor} tone="green" />
        <AdmKpi label="أحداث أمنية (٢٤س)" value={arn(4)} sub="٢ عالية الخطورة" icon={AlertTriangle} tone="red" />
      </div>

      <AdmTabs<UTab>
        value={tab} onChange={setTab}
        tabs={[
          { id: 'users', label: 'المستخدمون', badge: ADMIN_USERS.length },
          { id: 'roles', label: 'الأدوار' },
          { id: 'logins', label: 'سجل الدخول' },
          { id: 'sessions', label: 'الجلسات', badge: SESSIONS.length },
          { id: 'security', label: 'الأمان', badge: SECURITY_EVENTS.length },
        ]}
      />

      {tab === 'users' && (
        <AdmPanel
          title="دليل المستخدمين"
          action={
            <div className="flex items-center gap-2 rounded-lg border border-adm-line bg-adm-bg/60 px-2.5 py-1.5">
              <Search className="h-3 w-3 text-adm-muted" />
              <input value={q} onChange={(e) => setQ(e.target.value)} aria-label="بحث المستخدمين" placeholder="بحث..." className="w-32 bg-transparent text-[11.5px] outline-none" />
            </div>
          }
        >
          <AdmTable
            min={880}
            head={['المستخدم', 'النطاق', 'الدور', 'المنشأة', 'MFA', 'آخر دخول', 'الحالة', '']}
            rows={list.map((u) => [
              <div>
                <span className="block font-semibold text-adm-text">{u.name}</span>
                <span className="adm-mono block text-[9.5px] text-adm-muted" dir="ltr">{u.email}</span>
              </div>,
              <AdmChip tone={u.scope === 'منصة' ? 'violet' : 'muted'}>{u.scope}</AdmChip>,
              <span className="adm-mono text-[11px]" dir="ltr">{u.role}</span>,
              <span className="text-adm-muted">{u.business ?? '—'}</span>,
              u.mfa ? <AdmChip tone="green">مفعّل</AdmChip> : <AdmChip tone="red">غير مفعّل</AdmChip>,
              <span className="adm-mono whitespace-nowrap text-[10.5px] text-adm-muted">{u.lastLogin}</span>,
              <AdmChip tone={u.status === 'نشط' ? 'green' : u.status === 'مقفل' ? 'red' : 'amber'}>{u.status}</AdmChip>,
              mayManage
                ? <button className="text-[10.5px] font-semibold text-adm-cyan hover:underline">إدارة</button>
                : <Lock className="h-3 w-3 text-adm-muted/40" />,
            ])}
          />
        </AdmPanel>
      )}

      {tab === 'roles' && (
        <AdmPanel title="توزيع الأدوار" hint="انتقل إلى «الأدوار والصلاحيات» للمصفوفة الكاملة">
          <AdmTable
            min={520}
            head={['الدور', 'النطاق', 'المستخدمون', 'الوصف']}
            rows={[
              ['Super Admin', 'منصة', 2, 'صلاحية كاملة'],
              ['Admin', 'منصة', 5, 'إدارة المنشآت والمستخدمين'],
              ['Finance Admin', 'منصة', 3, 'الاشتراكات والاسترداد'],
              ['Support Admin', 'منصة', 8, 'التذاكر والتصعيد'],
              ['Compliance Admin', 'منصة', 2, 'التوثيق وسجل التدقيق'],
              ['Developer', 'منصة', 6, 'النظام والتكاملات'],
              ['Analyst', 'منصة', 4, 'قراءة فقط'],
            ].map((r) => [
              <span className="adm-mono font-semibold text-adm-text" dir="ltr">{r[0]}</span>,
              <AdmChip tone="violet">{r[1]}</AdmChip>,
              <span className="adm-mono">{arn(r[2] as number)}</span>,
              <span className="text-adm-muted">{r[3]}</span>,
            ])}
          />
        </AdmPanel>
      )}

      {tab === 'logins' && (
        <AdmPanel title="سجل تسجيل الدخول" hint="login history">
          <AdmTable
            min={700}
            head={['المستخدم', 'IP', 'الجهاز', 'الموقع', 'الوقت', 'النتيجة']}
            rows={LOGIN_HISTORY.map((l) => [
              <span className="font-semibold text-adm-text">{l.user}</span>,
              <span className="adm-mono text-[11px]" dir="ltr">{l.ip}</span>,
              <span className="adm-mono text-[10.5px] text-adm-muted" dir="ltr">{l.device}</span>,
              <span className="text-adm-muted">{l.city}</span>,
              <span className="adm-mono whitespace-nowrap text-[10.5px] text-adm-muted">{l.at}</span>,
              l.ok ? <AdmChip tone="green">ناجح</AdmChip> : <AdmChip tone="red">فاشل</AdmChip>,
            ])}
          />
        </AdmPanel>
      )}

      {tab === 'sessions' && (
        <AdmPanel title="الجلسات النشطة" hint="sessions">
          <AdmTable
            min={640}
            head={['المستخدم', 'الجهاز', 'IP', 'بدأت', '']}
            rows={SESSIONS.map((s) => [
              <span className="font-semibold text-adm-text">{s.user}</span>,
              <span className="adm-mono text-[10.5px]" dir="ltr">{s.device}</span>,
              <span className="adm-mono text-[11px]" dir="ltr">{s.ip}</span>,
              <span className="adm-mono text-[10.5px] text-adm-muted">{s.started}</span>,
              s.current
                ? <AdmChip tone="cyan">هذه الجلسة</AdmChip>
                : <button className="text-[10.5px] font-semibold text-adm-red hover:underline">إنهاء</button>,
            ])}
          />
        </AdmPanel>
      )}

      {tab === 'security' && (
        <AdmPanel title="الأحداث الأمنية" hint="security">
          <div className="grid gap-2">
            {SECURITY_EVENTS.map((e, i) => (
              <div key={i} className={`rounded-lg border px-4 py-3 ${
                e.level === 'high' ? 'border-adm-red/30 bg-adm-red/[0.07]'
                  : e.level === 'medium' ? 'border-adm-amber/30 bg-adm-amber/[0.07]'
                    : 'border-adm-line bg-adm-panel'
              }`}>
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[12.5px] font-semibold text-adm-text">{e.title}</p>
                    <p className="mt-1 text-[11px] leading-5 text-adm-muted">{e.detail}</p>
                  </div>
                  <AdmChip tone={e.level === 'high' ? 'red' : e.level === 'medium' ? 'amber' : 'muted'}>{e.at}</AdmChip>
                </div>
              </div>
            ))}
          </div>
        </AdmPanel>
      )}
    </div>
  );
}

/* ------------------------------ Billing ------------------------------ */

type BTab = 'subs' | 'payments' | 'refunds' | 'coupons' | 'failed';

export function BillingSection({ role }: { role: string }) {
  const [tab, setTab] = useState<BTab>('subs');
  const mayRefund = can(role, 'billing.refund', 'platform');
  const mayCoupon = can(role, 'billing.coupon', 'platform');

  if (!can(role, 'billing.view', 'platform')) {
    return (
      <div className="grid gap-5">
        <AdmHead title="الفوترة" en="Billing" />
        <AdmPanel>
          <div className="grid place-items-center py-16 text-center">
            <Lock className="h-8 w-8 text-adm-red/60" />
            <p className="mt-4 text-[14px] font-semibold text-adm-text">لا تملك صلاحية billing.view</p>
            <p className="mt-1.5 text-[12px] text-adm-muted">بدّل الدور من الأعلى إلى Finance Admin أو Super Admin.</p>
          </div>
        </AdmPanel>
      </div>
    );
  }

  return (
    <div className="grid gap-5">
      <AdmHead title="الفوترة" en="Billing · subscriptions · payments · refunds · coupons" />

      <div className="grid gap-3 sm:grid-cols-4">
        <AdmKpi label="MRR" value={sar(892400)} delta="٪١١+" up icon={CircleDollarSign} tone="amber" />
        <AdmKpi label="اشتراكات نشطة" value={arn(3080)} sub="٪٦٤ سنوي" icon={Repeat} tone="cyan" />
        <AdmKpi label="مبالغ مستردة (شهر)" value={sar(1046)} sub="٣ عمليات" icon={RefreshCcw} tone="violet" />
        <AdmKpi label="مدفوعات فاشلة" value={arn(3)} sub="تحتاج متابعة" icon={XCircle} tone="red" />
      </div>

      <AdmTabs<BTab>
        value={tab} onChange={setTab}
        tabs={[
          { id: 'subs', label: 'الاشتراكات', badge: SUBSCRIPTIONS.length },
          { id: 'payments', label: 'المدفوعات' },
          { id: 'refunds', label: 'الاسترداد', badge: REFUNDS.length },
          { id: 'coupons', label: 'القسائم' },
          { id: 'failed', label: 'مدفوعات فاشلة', badge: FAILED_PAYMENTS.length },
        ]}
      />

      {tab === 'subs' && (
        <AdmPanel title="الاشتراكات">
          <AdmTable
            min={760}
            head={['المعرّف', 'المنشأة', 'الباقة', 'الدورة', 'المبلغ', 'التجديد القادم', 'الحالة']}
            rows={SUBSCRIPTIONS.map((s) => [
              <span className="adm-mono text-[11px] text-adm-muted" dir="ltr">{s.id}</span>,
              <span className="font-semibold text-adm-text">{s.business}</span>,
              <AdmChip tone={s.plan === 'المؤسسات' ? 'violet' : s.plan === 'الاحتراف' ? 'amber' : 'cyan'}>{s.plan}</AdmChip>,
              <span className="text-adm-muted">{s.cycle}</span>,
              <span className="adm-mono">{sar(s.amount)}</span>,
              <span className="text-adm-muted">{s.next}</span>,
              <AdmChip tone={s.status === 'نشط' ? 'green' : s.status === 'تجربة' ? 'amber' : 'red'}>{s.status}</AdmChip>,
            ])}
          />
        </AdmPanel>
      )}

      {tab === 'payments' && (
        <AdmPanel title="المدفوعات الواردة">
          <AdmTable
            min={680}
            head={['المرجع', 'المنشأة', 'المبلغ', 'الوسيلة', 'الحالة', 'الوقت']}
            rows={ADMIN_PAYMENTS.map((p) => [
              <span className="adm-mono text-[11px]" dir="ltr">{p.id}</span>,
              <span className="font-semibold text-adm-text">{p.business}</span>,
              <span className="adm-mono">{sar(p.amount)}</span>,
              <AdmChip>{p.method}</AdmChip>,
              <AdmChip tone={p.status === 'ناجح' ? 'green' : p.status === 'فاشل' ? 'red' : 'amber'}>{p.status}</AdmChip>,
              <span className="adm-mono whitespace-nowrap text-[10.5px] text-adm-muted">{p.at}</span>,
            ])}
          />
        </AdmPanel>
      )}

      {tab === 'refunds' && (
        <AdmPanel
          title="عمليات الاسترداد"
          action={mayRefund
            ? <AdmBtn label="استرداد جديد" icon={RefreshCcw} tone="violet" />
            : <span className="flex items-center gap-1.5 text-[10.5px] text-adm-muted/60"><Lock className="h-3 w-3" /> billing.refund مطلوب</span>}
        >
          <AdmTable
            min={720}
            head={['المرجع', 'المنشأة', 'المبلغ', 'السبب', 'نُفّذ بواسطة', 'الحالة', 'الوقت']}
            rows={REFUNDS.map((r) => [
              <span className="adm-mono text-[11px]" dir="ltr">{r.id}</span>,
              <span className="font-semibold text-adm-text">{r.business}</span>,
              <span className="adm-mono text-adm-red">−{sar(r.amount)}</span>,
              <span className="text-adm-muted">{r.reason}</span>,
              <span className="text-adm-muted">{r.by}</span>,
              <AdmChip tone={r.status === 'مكتمل' ? 'green' : 'amber'}>{r.status}</AdmChip>,
              <span className="adm-mono whitespace-nowrap text-[10.5px] text-adm-muted">{r.at}</span>,
            ])}
          />
        </AdmPanel>
      )}

      {tab === 'coupons' && (
        <AdmPanel
          title="القسائم"
          action={mayCoupon
            ? <AdmBtn label="قسيمة جديدة" icon={Ticket} tone="cyan" />
            : <span className="flex items-center gap-1.5 text-[10.5px] text-adm-muted/60"><Lock className="h-3 w-3" /> billing.coupon مطلوب</span>}
        >
          <AdmTable
            min={620}
            head={['الرمز', 'الخصم', 'الاستخدام', 'الحد', 'ينتهي', 'الحالة']}
            rows={COUPONS.map((c) => [
              <span className="adm-mono font-bold text-adm-cyan" dir="ltr">{c.code}</span>,
              <span className="font-semibold text-adm-text">{c.discount}</span>,
              <span className="adm-mono">{arn(c.uses)}</span>,
              <span className="adm-mono text-adm-muted">{arn(c.limit)}</span>,
              <span className="text-adm-muted">{c.expires}</span>,
              <AdmChip tone={c.status === 'نشط' ? 'green' : 'muted'}>{c.status}</AdmChip>,
            ])}
          />
        </AdmPanel>
      )}

      {tab === 'failed' && (
        <AdmPanel title="المدفوعات الفاشلة" hint="dunning queue">
          <AdmTable
            min={680}
            head={['المنشأة', 'المبلغ', 'السبب', 'المحاولات', 'المحاولة القادمة', 'منذ']}
            rows={FAILED_PAYMENTS.map((f) => [
              <span className="font-semibold text-adm-text">{f.business}</span>,
              <span className="adm-mono">{sar(f.amount)}</span>,
              <span className="text-adm-red">{f.reason}</span>,
              <AdmChip tone={f.attempts >= 3 ? 'red' : 'amber'}>{arn(f.attempts)}/٣</AdmChip>,
              <span className="text-adm-muted">{f.next}</span>,
              <span className="adm-mono text-[10.5px] text-adm-muted">{f.at}</span>,
            ])}
          />
        </AdmPanel>
      )}
    </div>
  );
}

export const BillingIcon = CreditCard;
export const KeyIcon = KeyRound;
