import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  UserCog, UserPlus, Users, Clock, ShieldCheck, FileText, X, Phone, Briefcase,
  CalendarClock, Wallet, KeyRound, CheckCircle2, Plug, ListChecks,
} from 'lucide-react';
import { ActionBtn, DataTable, Kpi, ModuleHead, Panel, Pill, Tabs } from '../kit';
import { PAYROLL_INTEGRATIONS, ROLES, STAFF, type Employee } from '../../../lib/hr';
import { TASKS } from '../../../lib/dashboardData';
import { ar, money } from '../../../lib/store';

type Tab = 'directory' | 'roles' | 'attendance' | 'tasks' | 'docs' | 'payroll';

const ATT_TONE = { 'حاضر': 'brand', 'متأخر': 'accent', 'غائب': 'red', 'إجازة': 'muted' } as const;
const ST_TONE = { 'نشط': 'brand', 'إجازة': 'muted', 'تحت التجربة': 'accent', 'موقوف': 'red' } as const;

export default function EmployeesModule({ onAdd }: { onAdd: () => void }) {
  const [tab, setTab] = useState<Tab>('directory');
  const [open, setOpen] = useState<Employee | null>(null);

  const present = STAFF.filter((s) => s.attendance === 'حاضر').length;
  const expiringDocs = STAFF.flatMap((s) => s.docs.filter((d) => d.days <= 30).map((d) => ({ ...d, who: s.name })));

  return (
    <div>
      <ModuleHead icon={UserCog} title="الموظفون" en="Employee Management">
        <ActionBtn label="إضافة موظف" icon={UserPlus} onClick={onAdd} />
      </ModuleHead>

      <div className="mt-6 grid gap-3 sm:grid-cols-4">
        <Kpi label="إجمالي الموظفين" value={ar(STAFF.length)} delta="٦ أقسام" up icon={Users} featured />
        <Kpi label="حاضرون الآن" value={ar(present)} delta="من رديتين" up icon={Clock} />
        <Kpi label="الأدوار" value={ar(ROLES.length)} delta="صلاحيات مخصصة" up icon={ShieldCheck} />
        <Kpi label="وثائق تنتهي" value={ar(expiringDocs.length)} delta="خلال ٣٠ يوماً" icon={FileText} accent />
      </div>

      <div className="mt-4">
        <Tabs<Tab>
          value={tab} onChange={setTab}
          tabs={[
            { id: 'directory', label: 'دليل الموظفين', badge: STAFF.length },
            { id: 'roles', label: 'الأدوار والصلاحيات' },
            { id: 'attendance', label: 'الحضور' },
            { id: 'tasks', label: 'المهام', badge: TASKS.filter((t) => !t.done).length },
            { id: 'docs', label: 'وثائق الموظفين' },
            { id: 'payroll', label: 'الرواتب (تكامل)' },
          ]}
        />
      </div>

      <div className="mt-5 grid gap-4">
        {tab === 'directory' && (
          <Panel title="دليل الموظفين" hint="اضغط لفتح الملف">
            <div className="mt-3">
              <DataTable
                min={820}
                head={['الموظف', 'الجوال', 'الدور', 'القسم', 'تاريخ الالتحاق', 'مرجع الراتب', 'الحالة']}
                rows={STAFF.map((s) => [
                  <button onClick={() => setOpen(s)} className="flex items-center gap-2.5 text-right">
                    <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand text-[11px] font-bold text-accent-200">{s.name.slice(0, 1)}</span>
                    <span>
                      <span className="block font-semibold text-ink hover:text-accent">{s.name}</span>
                      <span className="block text-[10px] text-muted" dir="ltr">{s.id}</span>
                    </span>
                  </button>,
                  <span dir="ltr" className="text-muted">{s.phone}</span>,
                  s.role,
                  <Pill tone="muted">{s.department}</Pill>,
                  <span className="text-muted">{s.joined}</span>,
                  <span dir="ltr" className="text-muted">{s.salaryRef}</span>,
                  <Pill tone={ST_TONE[s.status]}>{s.status}</Pill>,
                ])}
              />
            </div>
          </Panel>
        )}

        {tab === 'roles' && (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {ROLES.map((r) => (
              <div key={r.id} className="rounded-2xl border border-line bg-white p-5">
                <div className="flex items-start justify-between">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-sand-2 text-brand"><KeyRound className="h-4 w-4" /></span>
                  <Pill tone="muted">{ar(r.count)} مستخدم</Pill>
                </div>
                <h3 className="mt-4 text-[15px] font-semibold text-ink">{r.name}</h3>
                <p className="mt-1.5 text-[12px] leading-6 text-muted">{r.desc}</p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {r.perms.map((p) => <li key={p} className="rounded-md bg-sand px-2 py-1 text-[10.5px] text-brand">{p}</li>)}
                </ul>
              </div>
            ))}
          </div>
        )}

        {tab === 'attendance' && (
          <>
            <Panel title="حضور اليوم" hint="Attendance integration-ready">
              <div className="mt-3">
                <DataTable
                  head={['الموظف', 'الرديّة', 'الحالة', 'المهام المفتوحة']}
                  rows={STAFF.map((s) => [
                    <span className="font-semibold text-ink">{s.name}</span>,
                    <span className="text-muted">{s.shift}</span>,
                    <Pill tone={ATT_TONE[s.attendance]}>{s.attendance}</Pill>,
                    ar(s.tasksOpen),
                  ])}
                />
              </div>
            </Panel>
            <Panel title="ربط أجهزة الحضور">
              <p className="mt-3 text-[12.5px] leading-7 text-muted">
                الموديول جاهز للربط مع أجهزة البصمة وأنظمة الحضور عبر REST API وWebhooks — دون إعادة بناء نظام حضور كامل داخل سَهلة.
              </p>
            </Panel>
          </>
        )}

        {tab === 'tasks' && (
          <Panel title="مهام الفريق">
            <ul className="mt-4 grid gap-2.5">
              {TASKS.map((t) => (
                <li key={t.title} className="flex items-start gap-3 rounded-xl bg-sand px-4 py-3.5">
                  <span className={`mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded border ${t.done ? 'border-brand bg-brand text-sand' : 'border-line'}`}>
                    {t.done && <CheckCircle2 className="h-3 w-3" />}
                  </span>
                  <div className="flex-1">
                    <p className={`text-[13px] ${t.done ? 'text-muted line-through' : 'font-medium text-ink'}`}>{t.title}</p>
                    <p className="mt-0.5 text-[10px] text-muted">{t.owner} · {t.when}</p>
                  </div>
                  <ListChecks className="h-4 w-4 text-muted" />
                </li>
              ))}
            </ul>
          </Panel>
        )}

        {tab === 'docs' && (
          <Panel title="وثائق الموظفين وتواريخ الانتهاء">
            <div className="mt-3">
              <DataTable
                head={['الموظف', 'الوثيقة', 'المتبقي', 'الحالة']}
                rows={STAFF.flatMap((s) => s.docs.map((d) => [
                  <span className="font-semibold text-ink">{s.name}</span>,
                  d.name,
                  `${ar(d.days)} يوم`,
                  <Pill tone={d.days <= 30 ? 'accent' : 'brand'}>{d.days <= 30 ? 'تقترب من الانتهاء' : 'سارية'}</Pill>,
                ]))}
              />
            </div>
          </Panel>
        )}

        {tab === 'payroll' && (
          <>
            <Panel title="الرواتب — جاهز للتكامل">
              <p className="mt-3 text-[13px] leading-8 text-muted">
                لا نعيد بناء كل وظائف الموارد البشرية والرواتب داخل سَهلة. في المرحلة الأولى نحتفظ بـ <b className="text-brand">مرجع راتب</b> لكل موظف
                ونوفّر منافذ جاهزة للربط مع أنظمة الرواتب والجهات الرسمية.
              </p>
              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {PAYROLL_INTEGRATIONS.map((p) => (
                  <div key={p.name} className="flex items-start gap-3 rounded-2xl border border-line bg-sand px-4 py-3.5">
                    <Plug className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <div className="flex-1">
                      <p className="text-[13px] font-semibold text-ink">{p.name}</p>
                      <p className="mt-0.5 text-[11.5px] leading-6 text-muted">{p.desc}</p>
                    </div>
                    <Pill tone="muted">{p.state}</Pill>
                  </div>
                ))}
              </div>
            </Panel>
            <Panel title="مراجع الرواتب">
              <div className="mt-3">
                <DataTable
                  head={['الموظف', 'الدور', 'مرجع الراتب', 'القسم', 'الحالة']}
                  rows={STAFF.map((s) => [
                    <span className="font-semibold text-ink">{s.name}</span>, s.role,
                    <span dir="ltr" className="text-muted">{s.salaryRef}</span>,
                    <Pill tone="muted">{s.department}</Pill>,
                    <Pill tone={ST_TONE[s.status]}>{s.status}</Pill>,
                  ])}
                />
              </div>
            </Panel>
          </>
        )}
      </div>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setOpen(null)} className="fixed inset-0 z-[70] grid place-items-center bg-ink/70 p-4 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, y: 16 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg overflow-hidden rounded-3xl border border-line bg-sand"
            >
              <div className="flex items-start justify-between border-b border-line px-6 py-5">
                <div className="flex items-center gap-3.5">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand text-lg font-bold text-accent-200">{open.name.slice(0, 1)}</span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-ink">{open.name}</h3>
                    <p className="text-[11px] text-muted">{open.role} · {open.department}</p>
                  </div>
                </div>
                <button onClick={() => setOpen(null)} className="grid h-8 w-8 place-items-center rounded-lg text-muted hover:bg-sand-2" aria-label="إغلاق"><X className="h-4 w-4" /></button>
              </div>
              <div className="grid gap-3 px-6 py-6">
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {[
                    { i: Phone, k: 'الجوال', v: open.phone, ltr: true },
                    { i: Briefcase, k: 'الدور', v: open.role },
                    { i: CalendarClock, k: 'تاريخ الالتحاق', v: open.joined },
                    { i: Wallet, k: 'مرجع الراتب', v: open.salaryRef, ltr: true },
                  ].map((r) => (
                    <div key={r.k} className="flex items-start gap-3 rounded-xl border border-line bg-white px-4 py-3">
                      <r.i className="mt-0.5 h-4 w-4 shrink-0 text-muted" />
                      <div>
                        <p className="text-[10px] text-muted">{r.k}</p>
                        <p className="text-[13px] font-semibold text-ink" dir={r.ltr ? 'ltr' : 'rtl'}>{r.v}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="rounded-xl bg-white px-4 py-3">
                  <p className="text-[10px] text-muted">الصلاحيات</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {open.permissions.map((p) => <Pill key={p} tone="brand">{p}</Pill>)}
                  </div>
                </div>
                <div className="rounded-xl bg-white px-4 py-3">
                  <p className="text-[10px] text-muted">الوثائق</p>
                  <ul className="mt-2 grid gap-1.5">
                    {open.docs.map((d) => (
                      <li key={d.name} className="flex items-center justify-between text-[12.5px]">
                        <span className="text-foreground/85">{d.name}</span>
                        <Pill tone={d.days <= 30 ? 'accent' : 'muted'}>بقي {ar(d.days)} يوم</Pill>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-ink px-4 py-3.5 text-sand">
                  <span className="text-[12.5px]">الحالة اليوم</span>
                  <span className="text-[13px] font-semibold text-accent">{open.attendance} · {open.shift}</span>
                </div>
                <p className="text-center text-[10.5px] text-muted">الراتب يُدار عبر نظام الرواتب المرتبط · مرجع {open.salaryRef} · {money(0)} غير مخزّن في سَهلة</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
