import { useState } from 'react';
import {
  Wallet, ArrowDownLeft, ArrowUpRight, Receipt, FileText, Percent, PiggyBank,
  Waves, BarChart3, CircleDollarSign, Download, Plus,
} from 'lucide-react';
import { ActionBtn, Bars, DataTable, Kpi, ModuleHead, Panel, Pill, ProgressRow, Tabs } from '../kit';
import {
  AP, AR, CASHFLOW, EXPENSES, INCOME, MONTHLY_SALES, PAYMENTS, PL, REPORTS,
} from '../../../lib/finance';
import { INVOICES } from '../../../lib/dashboardData';
import { ar, money, type DashState } from '../../../lib/store';

type Tab = 'overview' | 'income' | 'expenses' | 'ar' | 'ap' | 'payments' | 'invoices' | 'tax' | 'pl' | 'cash' | 'reports';

export default function FinanceModule({ state, onInvoice, onExpense }: { state: DashState; onInvoice: () => void; onExpense: () => void }) {
  const [tab, setTab] = useState<Tab>('overview');

  return (
    <div>
      <ModuleHead icon={Wallet} title="المالية" en="Finance">
        <ActionBtn label="فاتورة جديدة" icon={FileText} onClick={onInvoice} />
        <ActionBtn label="تسجيل مصروف" icon={Plus} variant="ghost" onClick={onExpense} />
      </ModuleHead>

      <div className="mt-6">
        <Tabs<Tab>
          value={tab}
          onChange={setTab}
          tabs={[
            { id: 'overview', label: 'نظرة عامة' },
            { id: 'income', label: 'الإيرادات' },
            { id: 'expenses', label: 'المصروفات' },
            { id: 'ar', label: 'ذمم مدينة', badge: AR.length },
            { id: 'ap', label: 'ذمم دائنة', badge: AP.length },
            { id: 'payments', label: 'المدفوعات' },
            { id: 'invoices', label: 'الفواتير' },
            { id: 'tax', label: 'الضريبة' },
            { id: 'pl', label: 'الأرباح والخسائر' },
            { id: 'cash', label: 'التدفق النقدي' },
            { id: 'reports', label: 'التقارير' },
          ]}
        />
      </div>

      <div className="mt-5 grid gap-4">
        {tab === 'overview' && (
          <>
            <div className="grid gap-3 sm:grid-cols-4">
              <Kpi label="إيراد الشهر" value={money(PL.revenue)} delta="٪١١+" up icon={CircleDollarSign} featured />
              <Kpi label="مجمل الربح" value={money(PL.grossProfit)} delta="هامش ٪٦٦" up icon={PiggyBank} />
              <Kpi label="صافي الربح" value={money(PL.netProfit)} delta="هامش ٪٢٧" up icon={BarChart3} accent />
              <Kpi label="ضريبة مستحقة" value={money(PL.vatDue)} delta="الإقرار بعد ١٨ يوماً" icon={Percent} />
            </div>
            <div className="grid gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
              <Panel title="المبيعات الشهرية" hint="ر.س">
                <Bars data={MONTHLY_SALES.map((m) => ({ label: m.m, value: m.v }))} />
              </Panel>
              <Panel title="توزيع المصروفات">
                <div className="mt-5 grid gap-3.5">
                  {EXPENSES.slice(0, 5).map((e) => (
                    <ProgressRow key={e.category} label={e.category} right={`${money(e.amount)} · ٪${ar(e.share)}`} value={e.share * 2} tone={e.share > 40 ? 'accent' : 'brand'} />
                  ))}
                </div>
              </Panel>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <Kpi label="مبيعات اليوم" value={money(state.sales)} delta={`${ar(state.orders)} طلب`} up icon={CircleDollarSign} />
              <Kpi label="مصروفات اليوم" value={money(state.expenses)} delta="٣ قيود" icon={Receipt} />
              <Kpi label="صافي اليوم" value={money(state.sales - state.expenses)} delta="محدّث لحظياً" up icon={Wallet} accent />
            </div>
          </>
        )}

        {tab === 'income' && (
          <>
            <div className="grid gap-3 sm:grid-cols-3">
              <Kpi label="إجمالي الإيراد" value={money(PL.revenue)} delta="أغسطس" up icon={ArrowDownLeft} featured />
              <Kpi label="أعلى قناة" value="مبيعات الصالة" delta="٪٤٤ من الإجمالي" up icon={BarChart3} />
              <Kpi label="متوسط يومي" value={money(Math.round(PL.revenue / 30))} delta="٪٩+" up icon={CircleDollarSign} />
            </div>
            <Panel title="مصادر الدخل">
              <div className="mt-3">
                <DataTable
                  head={['المصدر', 'القناة', 'المبلغ', 'النسبة']}
                  rows={INCOME.map((i) => [
                    <span className="font-semibold text-ink">{i.source}</span>,
                    <Pill tone="muted">{i.channel}</Pill>,
                    money(i.amount),
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-24 rounded-full bg-sand-2"><div className="h-full rounded-full bg-brand" style={{ width: `${i.share}%` }} /></div>
                      <span className="text-muted">٪{ar(i.share)}</span>
                    </div>,
                  ])}
                />
              </div>
            </Panel>
          </>
        )}

        {tab === 'expenses' && (
          <>
            <div className="grid gap-3 sm:grid-cols-3">
              <Kpi label="إجمالي المصروفات" value={money(158400)} delta="٪٢+ عن يوليو" icon={ArrowUpRight} />
              <Kpi label="أكبر بند" value="مشتريات" delta="٪٤٧ من الإجمالي" icon={Receipt} accent />
              <Kpi label="توفير ممكن" value={money(6200)} delta="بتحسين المشتريات" up icon={PiggyBank} />
            </div>
            <Panel title="المصروفات حسب البند">
              <div className="mt-3">
                <DataTable
                  head={['البند', 'المبلغ', 'النسبة', 'الاتجاه']}
                  rows={EXPENSES.map((e) => [
                    <span className="font-semibold text-ink">{e.category}</span>,
                    money(e.amount),
                    `٪${ar(e.share)}`,
                    e.trend === 0 ? <Pill tone="muted">ثابت</Pill>
                      : e.trend > 0 ? <Pill tone="red">٪{ar(e.trend)}+</Pill>
                        : <Pill tone="brand">٪{ar(Math.abs(e.trend))}−</Pill>,
                  ])}
                />
              </div>
            </Panel>
          </>
        )}

        {tab === 'ar' && (
          <>
            <div className="grid gap-3 sm:grid-cols-3">
              <Kpi label="إجمالي الذمم المدينة" value={money(AR.reduce((s, a) => s + a.amount, 0))} delta="٤ فواتير" icon={ArrowDownLeft} />
              <Kpi label="متأخرة أكثر من ٣٠ يوم" value={money(5820)} delta="تحتاج متابعة" icon={Receipt} danger />
              <Kpi label="متوسط فترة التحصيل" value="٢٤ يوماً" delta="٣ أيام أسرع" up icon={BarChart3} />
            </div>
            <Panel title="ذمم العملاء (Accounts Receivable)">
              <div className="mt-3">
                <DataTable
                  head={['العميل', 'الفاتورة', 'المبلغ', 'العمر', 'الحالة', '']}
                  rows={AR.map((a) => [
                    <span className="font-semibold text-ink">{a.customer}</span>,
                    <span dir="ltr" className="text-muted">{a.invoice}</span>,
                    money(a.amount),
                    `${ar(a.age)} يوم`,
                    <Pill tone={a.status === 'متأخر' ? 'red' : 'brand'}>{a.status}</Pill>,
                    <button className="rounded-lg bg-sand-2 px-2.5 py-1 text-[11px] font-semibold text-brand hover:bg-brand hover:text-sand">تذكير</button>,
                  ])}
                />
              </div>
            </Panel>
          </>
        )}

        {tab === 'ap' && (
          <>
            <div className="grid gap-3 sm:grid-cols-3">
              <Kpi label="إجمالي الذمم الدائنة" value={money(AP.reduce((s, a) => s + a.amount, 0))} delta="٤ موردين" icon={ArrowUpRight} />
              <Kpi label="مستحق خلال ٧ أيام" value={money(12400)} delta="جهّز السيولة" icon={Receipt} accent />
              <Kpi label="متأخر" value={money(6300)} delta="مورد واحد" icon={Receipt} danger />
            </div>
            <Panel title="ذمم الموردين (Accounts Payable)">
              <div className="mt-3">
                <DataTable
                  head={['المورد', 'المستند', 'المبلغ', 'الاستحقاق', 'الحالة']}
                  rows={AP.map((a) => [
                    <span className="font-semibold text-ink">{a.supplier}</span>,
                    <span dir="ltr" className="text-muted">{a.bill}</span>,
                    money(a.amount),
                    <span className="text-muted">{a.due}</span>,
                    <Pill tone={a.status === 'متأخر' ? 'red' : a.status === 'مستحق' ? 'accent' : 'muted'}>{a.status}</Pill>,
                  ])}
                />
              </div>
            </Panel>
          </>
        )}

        {tab === 'payments' && (
          <Panel title="المدفوعات الواردة والصادرة">
            <div className="mt-3">
              <DataTable
                head={['المرجع', 'الطرف', 'الوسيلة', 'الاتجاه', 'المبلغ', 'التاريخ']}
                rows={PAYMENTS.map((p) => [
                  <span dir="ltr" className="font-semibold text-ink">{p.ref}</span>,
                  p.party,
                  <Pill tone="muted">{p.method}</Pill>,
                  <Pill tone={p.direction === 'وارد' ? 'brand' : 'accent'}>{p.direction}</Pill>,
                  <span className={p.direction === 'وارد' ? 'font-semibold text-brand' : 'font-semibold text-red-500'}>
                    {p.direction === 'وارد' ? '+' : '−'}{money(p.amount)}
                  </span>,
                  <span className="text-muted">{p.date}</span>,
                ])}
              />
            </div>
          </Panel>
        )}

        {tab === 'invoices' && (
          <>
            <div className="grid gap-3 sm:grid-cols-3">
              <Kpi label="إجمالي الفواتير" value={ar(state.invoices)} delta="هذا الشهر" up icon={FileText} />
              <Kpi label="مدفوعة" value={ar(2)} delta="من آخر ٥" up icon={Receipt} />
              <Kpi label="متأخرة" value={ar(2)} delta={money(5820)} icon={Receipt} danger />
            </div>
            <Panel title="الفواتير الأخيرة">
              <div className="mt-3">
                <DataTable
                  head={['رقم الفاتورة', 'العميل', 'الإجمالي', 'الحالة', 'الاستحقاق']}
                  rows={INVOICES.map((v) => [
                    <span dir="ltr" className="font-semibold text-ink">{v.no}</span>, v.client, money(v.total),
                    <Pill tone={v.status === 'مدفوعة' ? 'brand' : v.status === 'متأخرة' ? 'red' : 'accent'}>{v.status}</Pill>,
                    <span className="text-muted">{v.due}</span>,
                  ])}
                />
              </div>
            </Panel>
          </>
        )}

        {tab === 'tax' && (
          <>
            <div className="grid gap-3 sm:grid-cols-3">
              <Kpi label="ضريبة محصّلة (مخرجات)" value={money(PL.vatCollected)} delta="٪١٥" icon={Percent} />
              <Kpi label="ضريبة مدفوعة (مدخلات)" value={money(PL.vatPaid)} delta="قابلة للخصم" icon={Receipt} />
              <Kpi label="المستحق للهيئة" value={money(PL.vatDue)} delta="الإقرار بعد ١٨ يوماً" icon={Percent} accent />
            </div>
            <Panel title="إقرار ضريبة القيمة المضافة" hint="الربع الحالي">
              <div className="mt-4 grid gap-2.5">
                {[
                  ['مبيعات خاضعة للنسبة الأساسية ٪١٥', money(217800), money(PL.vatCollected)],
                  ['مشتريات خاضعة للنسبة الأساسية', money(74300), money(PL.vatPaid)],
                  ['مبيعات معفاة / صفرية', money(0), money(0)],
                ].map(([k, base, vat]) => (
                  <div key={k} className="grid grid-cols-3 gap-3 rounded-xl bg-sand px-4 py-3 text-[12.5px]">
                    <span className="font-medium text-ink">{k}</span>
                    <span className="text-muted">الوعاء: {base}</span>
                    <span className="font-semibold text-brand">الضريبة: {vat}</span>
                  </div>
                ))}
                <div className="mt-2 flex items-center justify-between rounded-xl bg-ink px-4 py-4 text-sand">
                  <span className="text-[13px] font-semibold">صافي الضريبة المستحقة</span>
                  <span className="font-display text-xl font-bold text-accent">{money(PL.vatDue)}</span>
                </div>
              </div>
            </Panel>
          </>
        )}

        {tab === 'pl' && (
          <Panel title="قائمة الأرباح والخسائر" hint="أغسطس ٢٠٢٥">
            <div className="mt-4 grid gap-2">
              {[
                { k: 'الإيرادات', v: PL.revenue, strong: true },
                { k: 'تكلفة البضاعة المباعة', v: -PL.cogs },
                { k: 'مجمل الربح', v: PL.grossProfit, strong: true, line: true },
                { k: 'المصروفات التشغيلية', v: -PL.opex },
                { k: 'صافي الربح قبل الزكاة', v: PL.netProfit, strong: true, line: true },
              ].map((r) => (
                <div key={r.k} className={`flex items-center justify-between px-4 py-3 ${r.line ? 'rounded-xl bg-sand' : ''}`}>
                  <span className={`text-[13px] ${r.strong ? 'font-semibold text-ink' : 'text-muted'}`}>{r.k}</span>
                  <span className={`font-display text-[15px] ${r.v < 0 ? 'text-red-500' : r.strong ? 'font-bold text-brand' : 'text-ink'}`}>
                    {r.v < 0 ? `(${money(Math.abs(r.v))})` : money(r.v)}
                  </span>
                </div>
              ))}
              <div className="mt-2 grid gap-3 sm:grid-cols-3">
                <Kpi label="هامش مجمل الربح" value="٪٦٦" delta="ممتاز للقطاع" up icon={PiggyBank} />
                <Kpi label="هامش صافي الربح" value="٪٢٧" delta="٪٢+ عن يوليو" up icon={BarChart3} accent />
                <Kpi label="نقطة التعادل" value={money(127400)} delta="تم تجاوزها يوم ١٩" up icon={Waves} />
              </div>
            </div>
          </Panel>
        )}

        {tab === 'cash' && (
          <>
            <div className="grid gap-3 sm:grid-cols-3">
              <Kpi label="نقد وارد" value={money(217800)} delta="أغسطس" up icon={ArrowDownLeft} />
              <Kpi label="نقد صادر" value={money(158400)} delta="أغسطس" icon={ArrowUpRight} />
              <Kpi label="صافي التدفق" value={money(59400)} delta="موجب ٦ أشهر متتالية" up icon={Waves} accent />
            </div>
            <Panel title="التدفق النقدي الشهري">
              <div className="mt-5 grid gap-4">
                {CASHFLOW.map((c) => (
                  <div key={c.m} className="grid gap-1.5">
                    <div className="flex items-center justify-between text-[12px]">
                      <span className="font-semibold text-ink">{c.m}</span>
                      <span className="text-muted">وارد {money(c.in)} · صادر {money(c.out)} · صافي <b className="text-brand">{money(c.in - c.out)}</b></span>
                    </div>
                    <div className="flex gap-1">
                      <div className="h-2 rounded-full bg-brand" style={{ width: `${(c.in / 240000) * 100}%` }} />
                      <div className="h-2 rounded-full bg-accent/70" style={{ width: `${(c.out / 240000) * 100}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </Panel>
          </>
        )}

        {tab === 'reports' && (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {REPORTS.map((r) => (
              <div key={r.id} className="group rounded-2xl border border-line bg-white p-5 transition hover:-translate-y-1 hover:border-accent">
                <div className="flex items-start justify-between">
                  <BarChart3 className="h-5 w-5 text-brand" />
                  <Pill tone="muted">{r.delta}</Pill>
                </div>
                <h3 className="mt-4 text-[15px] font-semibold text-ink">{r.name}</h3>
                <p className="mt-1.5 text-[12px] leading-6 text-muted">{r.desc}</p>
                <p className="mt-3 font-display text-xl font-bold text-brand">{r.value}</p>
                <button className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-xl bg-sand-2 py-2 text-[12px] font-semibold text-brand transition group-hover:bg-brand group-hover:text-sand">
                  <Download className="h-3.5 w-3.5" /> تصدير PDF / Excel
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
