import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  LayoutDashboard, ShoppingCart, FileText, PackagePlus, UserPlus, Receipt, UserCog,
  TrendingUp, Wallet, ShoppingBag, Sparkles, AlertTriangle, PackageX,
  ArrowLeft, X, Check, CircleDollarSign, Store, ChevronLeft, ScanLine,
  UtensilsCrossed, Hotel, Boxes, Building2, PackageSearch,
} from 'lucide-react';
import DashHeader, { type Branch, type SearchItem } from '../components/dashboard/DashHeader';
import AIDrawer from '../components/dashboard/AIDrawer';
import QuickActionModal from '../components/dashboard/QuickActionModal';
import type { ActionId, ActionResult } from '../lib/quickActions';
import { Kpi, Panel, DataTable, Pill, ModuleHead, ActionBtn } from '../components/dashboard/kit';
import CustomersModule from '../components/dashboard/modules/CustomersModule';
import FinanceModule from '../components/dashboard/modules/FinanceModule';
import EInvoicingModule from '../components/dashboard/modules/EInvoicingModule';
import DocumentsModule from '../components/dashboard/modules/DocumentsModule';
import EmployeesModule from '../components/dashboard/modules/EmployeesModule';
import RestaurantModule from '../components/dashboard/modules/RestaurantModule';
import HotelModule from '../components/dashboard/modules/HotelModule';
import { MODULES, SECTORS } from '../lib/data';
import { ar, money, useDashboard, useOnboarding } from '../lib/store';
import { CRM } from '../lib/crm';
import { COMPLIANCE_DOCS, statusOf } from '../lib/compliance';
import { STAFF } from '../lib/hr';
import { MENU } from '../lib/restaurant';
import { INVOICES, ORDERS, PRODUCTS, TASKS, TOP_ITEMS, WEEK, DOCS } from '../lib/dashboardData';

type SectionId =
  | 'overview' | 'business' | 'sales' | 'finance' | 'einvoicing' | 'inventory'
  | 'customers' | 'operations' | 'documents' | 'ai' | 'restaurant' | 'hotel';

const QUICK: { id: ActionId; label: string; icon: React.ElementType; dark?: boolean }[] = [
  { id: 'sale', label: 'بيع جديد', icon: ShoppingCart, dark: true },
  { id: 'invoice', label: 'فاتورة جديدة', icon: FileText },
  { id: 'product', label: 'إضافة منتج', icon: PackagePlus },
  { id: 'customer', label: 'إضافة عميل', icon: UserPlus },
  { id: 'expense', label: 'تسجيل مصروف', icon: Receipt },
  { id: 'employee', label: 'إضافة موظف', icon: UserCog },
];

export default function Dashboard() {
  const { data } = useOnboarding();
  const { state, push, reset } = useDashboard();
  const [section, setSection] = useState<SectionId>('overview');
  const [ai, setAi] = useState(false);
  const [action, setAction] = useState<ActionId | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [navOpen, setNavOpen] = useState(false);
  const [dismissed, setDismissed] = useState<string[]>([]);

  const businessName = data.businessName || 'مطعم نجد الأصيل';
  const sector = SECTORS.find((s) => s.slug === data.businessType);
  const branches: Branch[] = [
    { id: 'main', name: businessName, city: `${data.city}${data.district ? ' · ' + data.district : ''}` },
    { id: 'b2', name: `${businessName} — فرع ٢`, city: data.city },
    { id: 'b3', name: 'المستودع الرئيسي', city: data.city },
  ];
  const [branch, setBranch] = useState(branches[0]);

  const net = state.sales - state.expenses;
  const expiringCount = COMPLIANCE_DOCS.filter((d) => statusOf(d.days) !== 'valid').length;

  const alerts = [
    { id: 'doc', icon: AlertTriangle, tone: 'accent', title: 'رخصة البلدية تنتهي بعد ١٤ يوماً', body: 'ابدأ التجديد الآن لتفادي غرامة إيقاف النشاط. لديك أيضاً تأمين مركبات منتهٍ منذ ١٢ يوماً.', cta: 'افتح الوثائق', go: 'documents' as SectionId },
    { id: 'stock', icon: PackageX, tone: 'red', title: '٣ أصناف تحت حد الطلب', body: 'أرز بسمتي ٥كج (٤ من ١٢)، زيت زيتون ١ل (٦ من ١٥)، دجاج طازج (٩ من ٢٠). الخميس ذروة الطلب.', cta: 'أنشئ أمر شراء', go: 'inventory' as SectionId },
    { id: 'insight', icon: TrendingUp, tone: 'brand', title: 'مبيعات الخميس أعلى بـ ٪٢٢ من المتوسط', body: 'ذروة الطلب بين ٧م و١٠م. زد موظفاً في الردية المسائية وارفع تحضير الأصناف الأربعة الأكثر مبيعاً.', cta: 'شاهد التحليل', go: 'ai' as SectionId },
  ].filter((a) => !dismissed.includes(a.id));

  const searchItems: SearchItem[] = useMemo(() => [
    ...MODULES.map((m) => ({ label: m.ar, hint: 'وحدة', go: m.id })),
    { label: 'الفوترة الإلكترونية', hint: 'ZATCA', go: 'einvoicing' },
    { label: 'وحدة المطاعم', hint: 'قطاع', go: 'restaurant' },
    { label: 'وحدة الفنادق', hint: 'قطاع', go: 'hotel' },
    ...ORDERS.map((o) => ({ label: `طلب ${o.id} · ${o.customer}`, hint: 'مبيعات', go: 'sales' })),
    ...INVOICES.map((i) => ({ label: `${i.no} · ${i.client}`, hint: 'فواتير', go: 'finance' })),
    ...PRODUCTS.map((p) => ({ label: p.name, hint: 'مخزون', go: 'inventory' })),
    ...CRM.map((c) => ({ label: c.name, hint: 'عملاء', go: 'customers' })),
    ...STAFF.map((s) => ({ label: s.name, hint: 'موظفون', go: 'operations' })),
    ...COMPLIANCE_DOCS.map((d) => ({ label: d.name, hint: 'وثائق', go: 'documents' })),
    ...MENU.map((m) => ({ label: m.name, hint: 'منيو', go: 'restaurant' })),
  ], []);

  const goto = (id: string) => {
    const valid: SectionId[] = ['business', 'sales', 'finance', 'einvoicing', 'inventory', 'customers', 'operations', 'documents', 'ai', 'restaurant', 'hotel'];
    setSection((valid as string[]).includes(id) ? (id as SectionId) : 'overview');
    setNavOpen(false);
  };

  const runAction = (r: ActionResult) => {
    push(r.activity, r.delta);
    setAction(null);
    setToast(r.toast);
    setTimeout(() => setToast(null), 2600);
  };

  const NAV: { id: SectionId; label: string; icon: React.ElementType; badge?: number; group: string }[] = [
    { id: 'overview', label: 'مركز القيادة', icon: LayoutDashboard, group: 'أساسي' },
    { id: 'business', label: 'الأعمال', icon: Building2, group: 'الوحدات' },
    { id: 'sales', label: 'المبيعات', icon: ShoppingCart, group: 'الوحدات' },
    { id: 'finance', label: 'المالية', icon: Wallet, group: 'الوحدات' },
    { id: 'einvoicing', label: 'الفوترة الإلكترونية', icon: ScanLine, group: 'الوحدات' },
    { id: 'inventory', label: 'المخزون', icon: Boxes, group: 'الوحدات' },
    { id: 'customers', label: 'العملاء — CRM', icon: UserPlus, group: 'الوحدات' },
    { id: 'operations', label: 'الموظفون والعمليات', icon: UserCog, group: 'الوحدات' },
    { id: 'documents', label: 'الوثائق والامتثال', icon: FileText, badge: expiringCount, group: 'الوحدات' },
    { id: 'ai', label: 'الذكاء الاصطناعي', icon: Sparkles, group: 'الوحدات' },
    { id: 'restaurant', label: 'وحدة المطاعم', icon: UtensilsCrossed, group: 'حسب القطاع' },
    { id: 'hotel', label: 'وحدة الفنادق', icon: Hotel, group: 'حسب القطاع' },
  ];

  const groups = ['أساسي', 'الوحدات', 'حسب القطاع'];

  return (
    <div className="min-h-screen bg-sand">
      <div className="flex">
        <aside className={`fixed inset-y-0 right-0 z-50 w-72 shrink-0 overflow-y-auto bg-ink px-4 py-5 transition-transform lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${navOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2.5">
              <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-brand">
                <span className="font-display text-lg font-bold text-accent-200">س</span>
                <span className="absolute -top-1 -left-1 h-2.5 w-2.5 rounded-full bg-accent" />
              </span>
              <span className="leading-none">
                <span className="block font-display text-base font-semibold text-sand">سَهلة</span>
                <span className="block text-[9px] tracking-[0.3em] text-accent">SAHLA</span>
              </span>
            </Link>
            <button onClick={() => setNavOpen(false)} className="grid h-8 w-8 place-items-center rounded-lg text-sand/60 lg:hidden" aria-label="إغلاق">
              <X className="h-4 w-4" />
            </button>
          </div>

          <nav className="mt-7 grid gap-4">
            {groups.map((g) => (
              <div key={g}>
                <p className="px-3 pb-2 text-[9.5px] font-semibold tracking-[0.15em] text-sand/30">{g}</p>
                <div className="grid gap-1">
                  {NAV.filter((n) => n.group === g).map((n) => {
                    const active = section === n.id;
                    return (
                      <button
                        key={n.id}
                        onClick={() => { setSection(n.id); setNavOpen(false); }}
                        className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-right text-[13px] transition ${
                          active ? 'bg-accent font-semibold text-ink' : 'text-sand/70 hover:bg-white/8'
                        }`}
                      >
                        <n.icon className={`h-4 w-4 shrink-0 ${active ? 'text-ink' : 'text-accent-200'}`} />
                        <span className="flex-1">{n.label}</span>
                        {!!n.badge && (
                          <span className={`rounded-md px-1.5 py-0.5 text-[9px] font-bold ${active ? 'bg-ink text-accent-200' : 'bg-accent text-ink'}`}>
                            {ar(n.badge)}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>

          <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="flex items-center gap-1.5 text-[11px] font-semibold text-accent-200"><Sparkles className="h-3.5 w-3.5" /> باقة النمو</p>
            <p className="mt-2 text-[11px] leading-6 text-sand/60">فعّل مدير الأعمال الذكي الكامل وتقارير الفروع في باقة الاحتراف.</p>
            <Link to="/pricing" className="mt-3 flex items-center justify-center gap-1.5 rounded-xl bg-accent py-2 text-[12px] font-semibold text-ink">
              ترقية الباقة <ArrowLeft className="h-3.5 w-3.5" />
            </Link>
          </div>

          <button onClick={reset} className="mt-4 w-full rounded-xl border border-white/10 py-2 text-[11px] text-sand/50 transition hover:text-sand">
            إعادة ضبط البيانات التجريبية
          </button>
        </aside>

        {navOpen && <div className="fixed inset-0 z-40 bg-ink/50 lg:hidden" onClick={() => setNavOpen(false)} />}

        <div className="min-w-0 flex-1">
          <DashHeader
            branches={branches}
            activeBranch={branch}
            onBranch={setBranch}
            owner={data.ownerName || 'محمد'}
            searchItems={searchItems}
            onSearchGo={goto}
            onOpenAI={() => setAi(true)}
            onMenu={() => setNavOpen(true)}
          />

          <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
            {section !== 'overview' && (
              <button onClick={() => setSection('overview')} className="mb-5 inline-flex items-center gap-1.5 text-xs font-semibold text-muted hover:text-brand">
                <ChevronLeft className="h-3.5 w-3.5 rotate-180" /> رجوع إلى مركز القيادة
              </button>
            )}

            {section === 'overview' && (
              <>
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="text-xs text-muted">{new Date().toLocaleDateString('ar-SA', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
                    <h1 className="mt-1 font-display text-2xl font-semibold text-ink sm:text-3xl">
                      صباح الخير، {data.ownerName || 'أبا فيصل'} 👋
                    </h1>
                    <p className="mt-1.5 text-sm text-muted">
                      {branch.name} · {sector?.name ?? 'مطاعم ومقاهي'}{data.category ? ` · ${data.category}` : ''}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 rounded-2xl border border-line bg-white px-4 py-2.5">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-brand-300" />
                    <span className="text-xs font-semibold text-brand">الفرع يعمل الآن</span>
                    <span className="text-[11px] text-muted">· ٤ موظفين حاضرون</span>
                  </div>
                </div>

                <SectionLabel title="نظرة اليوم" sub="مباشر ومحدّث مع كل عملية" />
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  <Kpi label="المبيعات" value={money(state.sales)} delta="٪١٢+ عن الأمس" up icon={CircleDollarSign} featured />
                  <Kpi label="الطلبات" value={ar(state.orders)} delta="٪٨+ عن الأمس" up icon={ShoppingBag} />
                  <Kpi label="المصروفات" value={money(state.expenses)} delta="٪٤− عن الأمس" up={false} icon={Receipt} />
                  <Kpi label="الصافي" value={money(net)} delta={`هامش ٪${Math.round((net / Math.max(state.sales, 1)) * 100)}`} up icon={Wallet} accent />
                </div>

                <SectionLabel title="تنبيهات الذكاء الاصطناعي" sub="ما يستحق انتباهك اليوم وغداً" icon={Sparkles} />
                {alerts.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-line bg-white/60 py-10 text-center text-sm text-muted">
                    لا توجد تنبيهات حالياً — كل شيء تحت السيطرة.
                  </div>
                ) : (
                  <div className="grid gap-3 lg:grid-cols-3">
                    {alerts.map((a, i) => (
                      <motion.div
                        key={a.id}
                        initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
                        className={`relative overflow-hidden rounded-2xl border p-5 ${
                          a.tone === 'accent' ? 'border-accent/45 bg-accent/10'
                            : a.tone === 'red' ? 'border-red-300 bg-red-50'
                              : 'border-brand/25 bg-white'
                        }`}
                      >
                        <button onClick={() => setDismissed([...dismissed, a.id])} className="absolute top-3 left-3 text-muted/60 hover:text-ink" aria-label="إخفاء">
                          <X className="h-3.5 w-3.5" />
                        </button>
                        <a.icon className={`h-5 w-5 ${a.tone === 'accent' ? 'text-accent' : a.tone === 'red' ? 'text-red-500' : 'text-brand'}`} />
                        <h3 className="mt-3 text-[15px] font-semibold text-ink">{a.title}</h3>
                        <p className="mt-2 text-[13px] leading-7 text-muted">{a.body}</p>
                        <button onClick={() => setSection(a.go)} className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand hover:text-accent">
                          {a.cta} <ArrowLeft className="h-3.5 w-3.5" />
                        </button>
                      </motion.div>
                    ))}
                  </div>
                )}

                <SectionLabel title="إجراءات سريعة" sub="أهم ما تفعله يومياً بضغطة واحدة" />
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                  {QUICK.map((q) => (
                    <button
                      key={q.id}
                      onClick={() => setAction(q.id)}
                      className={`group flex flex-col items-center gap-2.5 rounded-2xl border border-line p-4 transition-all duration-200 hover:-translate-y-1 hover:border-accent ${q.dark ? 'bg-brand text-sand' : 'bg-white text-brand'}`}
                    >
                      <span className={`grid h-10 w-10 place-items-center rounded-xl transition ${q.dark ? 'bg-white/10 text-accent-200' : 'bg-sand-2 text-brand group-hover:bg-accent group-hover:text-ink'}`}>
                        <q.icon className="h-4.5 w-4.5" />
                      </span>
                      <span className="text-[12.5px] font-semibold">{q.label}</span>
                    </button>
                  ))}
                </div>

                <div className="mt-8 grid gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
                  <Panel title="المبيعات خلال الأسبوع" hint="ر.س">
                    <div className="mt-5 flex h-44 items-end justify-between gap-2.5">
                      {WEEK.map((w, i) => {
                        const max = Math.max(...WEEK.map((x) => x.v));
                        return (
                          <div key={w.d} className="flex flex-1 flex-col items-center gap-2">
                            <span className="text-[10px] font-semibold text-muted">{ar(Math.round(w.v / 100) / 10)}ك</span>
                            <motion.div
                              initial={{ height: 0 }} animate={{ height: `${(w.v / max) * 100}%` }}
                              transition={{ delay: i * 0.06, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                              className={`w-full rounded-t-lg ${i === WEEK.length - 1 ? 'bg-accent' : 'bg-brand/75'}`}
                            />
                            <span className="text-[10px] text-muted">{w.d}</span>
                          </div>
                        );
                      })}
                    </div>
                  </Panel>

                  <Panel title="آخر الحركات" hint="مباشر">
                    <ul className="mt-4 grid gap-2.5">
                      {state.activity.slice(0, 6).map((a) => (
                        <li key={a.id} className="flex items-start gap-3 rounded-xl bg-sand px-3 py-2.5">
                          <span className={`mt-1 h-2 w-2 shrink-0 rounded-full ${a.kind === 'expense' ? 'bg-red-400' : a.kind === 'sale' ? 'bg-brand-300' : 'bg-accent'}`} />
                          <div className="flex-1">
                            <p className="text-[12.5px] font-medium text-ink">{a.title}</p>
                            <p className="text-[10px] text-muted">{a.meta}</p>
                          </div>
                          {a.amount != null && (
                            <span className={`text-[12px] font-semibold ${a.kind === 'expense' ? 'text-red-500' : 'text-brand'}`}>
                              {a.kind === 'expense' ? '−' : '+'}{ar(a.amount)}
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </Panel>
                </div>

                <div className="mt-4 grid gap-4 lg:grid-cols-3">
                  <Panel title="الأكثر مبيعاً اليوم">
                    <ul className="mt-4 grid gap-3">
                      {TOP_ITEMS.map((t) => (
                        <li key={t.name}>
                          <div className="flex items-center justify-between text-[12.5px]">
                            <span className="font-medium text-ink">{t.name}</span>
                            <span className="text-muted">{ar(t.qty)} × · {ar(t.revenue)} ر.س</span>
                          </div>
                          <div className="mt-1.5 h-1.5 w-full rounded-full bg-sand-2">
                            <div className="h-full rounded-full bg-brand" style={{ width: `${(t.revenue / 2470) * 100}%` }} />
                          </div>
                        </li>
                      ))}
                    </ul>
                  </Panel>

                  <Panel title="وثائق تنتهي قريباً">
                    <ul className="mt-4 grid gap-2.5">
                      {DOCS.slice(0, 4).map((d) => (
                        <li key={d.name} className="flex items-center justify-between rounded-xl bg-sand px-3 py-2.5">
                          <div>
                            <p className="text-[12.5px] font-medium text-ink">{d.name}</p>
                            <p className="text-[10px] text-muted">{d.type}</p>
                          </div>
                          <span className={`rounded-lg px-2 py-1 text-[11px] font-semibold ${d.days <= 21 ? 'bg-accent/20 text-accent' : 'bg-brand/10 text-brand'}`}>
                            {ar(d.days)} يوم
                          </span>
                        </li>
                      ))}
                    </ul>
                  </Panel>

                  <Panel title="مهام اليوم">
                    <ul className="mt-4 grid gap-2.5">
                      {TASKS.slice(0, 4).map((t) => (
                        <li key={t.title} className="flex items-start gap-2.5 rounded-xl bg-sand px-3 py-2.5">
                          <span className={`mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded border ${t.done ? 'border-brand bg-brand text-sand' : 'border-line'}`}>
                            {t.done && <Check className="h-2.5 w-2.5" />}
                          </span>
                          <div>
                            <p className={`text-[12.5px] ${t.done ? 'text-muted line-through' : 'font-medium text-ink'}`}>{t.title}</p>
                            <p className="text-[10px] text-muted">{t.owner} · {t.when}</p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </Panel>
                </div>
              </>
            )}

            {section === 'customers' && <CustomersModule onAdd={() => setAction('customer')} />}
            {section === 'finance' && <FinanceModule state={state} onInvoice={() => setAction('invoice')} onExpense={() => setAction('expense')} />}
            {section === 'einvoicing' && <EInvoicingModule data={data} />}
            {section === 'documents' && <DocumentsModule />}
            {section === 'operations' && <EmployeesModule onAdd={() => setAction('employee')} />}
            {section === 'restaurant' && <RestaurantModule state={state} onSale={() => setAction('sale')} />}
            {section === 'hotel' && <HotelModule />}

            {section === 'business' && <BusinessView data={data} sectorName={sector?.name ?? '—'} />}
            {section === 'sales' && <SalesView state={state} onSale={() => setAction('sale')} />}
            {section === 'inventory' && <InventoryView onAdd={() => setAction('product')} count={state.products} />}
            {section === 'ai' && <AiView state={state} sectorName={sector?.name ?? 'المطاعم'} />}
          </main>
        </div>
      </div>

      <AnimatePresence>
        {action && <QuickActionModal action={action} onClose={() => setAction(null)} onSubmit={runAction} />}
        {ai && <AIDrawer onClose={() => setAi(false)} state={state} businessName={businessName} />}
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 24 }}
            className="fixed bottom-6 left-1/2 z-[80] flex -translate-x-1/2 items-center gap-2.5 rounded-2xl bg-ink px-5 py-3.5 text-sand shadow-2xl"
          >
            <span className="grid h-6 w-6 place-items-center rounded-full bg-accent text-ink"><Check className="h-3.5 w-3.5" /></span>
            <span className="text-[13px] font-semibold">{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function SectionLabel({ title, sub, icon: Icon }: { title: string; sub?: string; icon?: React.ElementType }) {
  return (
    <div className="mt-8 mb-4">
      <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-ink">
        {Icon && <Icon className="h-4 w-4 text-accent" />}{title}
      </h2>
      {sub && <p className="mt-0.5 text-xs text-muted">{sub}</p>}
    </div>
  );
}

function BusinessView({ data, sectorName }: { data: ReturnType<typeof useOnboarding>['data']; sectorName: string }) {
  return (
    <div>
      <ModuleHead icon={Building2} title="الأعمال" en="Business" />
      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        <Kpi label="الفروع" value={ar(3)} delta="نشطة" up icon={Store} />
        <Kpi label="الموظفون" value={ar(STAFF.length)} delta="٤ حاضرون الآن" up icon={UserCog} />
        <Kpi label="القطاع" value={sectorName} delta={data.category || 'تصنيف عام'} up icon={LayoutDashboard} />
      </div>
      <div className="mt-4">
        <Panel title="ملف المنشأة">
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {[
              ['اسم المنشأة', data.businessName || 'مطعم نجد الأصيل'],
              ['المالك / المسؤول', data.ownerName || 'محمد العتيبي'],
              ['المدينة والحي', `${data.city}${data.district ? ' · ' + data.district : ''}`],
              ['العنوان', data.address || 'طريق الملك عبدالعزيز'],
              ['السجل التجاري', data.cr || '1010774411'],
              ['الرقم الضريبي', data.vatRegistered ? (data.vatNumber || '300012345600003') : 'غير مسجّلة في الضريبة'],
              ['وسيلة التواصل', data.contact || '05XXXXXXXX'],
              ['الوحدات المفعّلة', `${ar(data.manage.length || 6)} من ٦`],
            ].map(([k, v]) => (
              <div key={k} className="rounded-xl bg-sand px-4 py-3">
                <p className="text-[10px] text-muted">{k}</p>
                <p className="mt-0.5 text-[13px] font-semibold text-ink" dir="auto">{v}</p>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}

function SalesView({ state, onSale }: { state: ReturnType<typeof useDashboard>['state']; onSale: () => void }) {
  return (
    <div>
      <ModuleHead icon={ShoppingCart} title="المبيعات" en="Sales">
        <ActionBtn label="بيع جديد" icon={ShoppingCart} onClick={onSale} />
      </ModuleHead>
      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        <Kpi label="مبيعات اليوم" value={money(state.sales)} delta="٪١٢+" up icon={CircleDollarSign} featured />
        <Kpi label="الطلبات" value={ar(state.orders)} delta="٪٨+" up icon={ShoppingBag} />
        <Kpi label="متوسط الطلب" value={money(Math.round(state.sales / Math.max(state.orders, 1)))} delta="٪٩+" up icon={TrendingUp} />
      </div>
      <div className="mt-4">
        <Panel title="آخر الطلبات">
          <div className="mt-3">
            <DataTable
              head={['رقم الطلب', 'العميل', 'القناة', 'الإجمالي', 'الحالة', 'الوقت']}
              rows={ORDERS.map((o) => [
                <span className="font-semibold text-ink">{o.id}</span>, o.customer, o.channel, money(o.total),
                <Pill tone={o.status === 'مكتمل' ? 'brand' : o.status === 'ملغي' ? 'red' : 'accent'}>{o.status}</Pill>,
                <span className="text-muted">{o.time}</span>,
              ])}
            />
          </div>
        </Panel>
      </div>
    </div>
  );
}

function InventoryView({ onAdd, count }: { onAdd: () => void; count: number }) {
  return (
    <div>
      <ModuleHead icon={Boxes} title="المخزون" en="Inventory">
        <ActionBtn label="إضافة منتج" icon={PackagePlus} onClick={onAdd} />
      </ModuleHead>
      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        <Kpi label="الأصناف" value={ar(count)} delta="٥ فئات" up icon={PackagePlus} />
        <Kpi label="تحت حد الطلب" value={ar(3)} delta="تحتاج شراء" icon={PackageX} accent />
        <Kpi label="قيمة المخزون" value={money(184300)} delta="٪٣+ هذا الشهر" up icon={Wallet} />
      </div>
      <div className="mt-4">
        <Panel title="حالة المخزون" action={<span className="flex items-center gap-1.5 text-[11px] text-muted"><PackageSearch className="h-3.5 w-3.5" /> جرد لحظي</span>}>
          <div className="mt-3">
            <DataTable
              head={['الصنف', 'الرمز', 'الكمية', 'حد الطلب', 'السعر', 'الحالة']}
              rows={PRODUCTS.map((p) => [
                <span className="font-semibold text-ink">{p.name}</span>,
                <span dir="ltr" className="text-muted">{p.sku}</span>, ar(p.qty), ar(p.min), money(p.price),
                p.qty < p.min ? <Pill tone="red">نفاد وشيك</Pill> : <Pill tone="brand">متوفر</Pill>,
              ])}
            />
          </div>
        </Panel>
      </div>
    </div>
  );
}

function AiView({ state, sectorName }: { state: ReturnType<typeof useDashboard>['state']; sectorName: string }) {
  return (
    <div>
      <ModuleHead icon={Sparkles} title="مدير الأعمال الذكي" en="AI Business Manager" />
      <div className="mt-6 grid gap-4">
        <Panel title="ملخّص اليوم" hint="AI">
          <div className="mt-4 grid gap-3">
            {[
              `مبيعات اليوم ${money(state.sales)} من ${ar(state.orders)} طلب — أعلى من متوسط السبت بـ ٪١٢.`,
              `المصروفات ${money(state.expenses)} والصافي ${money(state.sales - state.expenses)} بهامش ٪${Math.round(((state.sales - state.expenses) / Math.max(state.sales, 1)) * 100)}.`,
              'ذروة الطلب بين ٧م و١٠م — أضف موظفاً في الرديّة المسائية يوم الخميس.',
              'أرز بسمتي وزيت الزيتون سينفدان قبل الخميس بحسب معدل الاستهلاك الحالي.',
              'فاتورتان متأخرتان بقيمة ٥٬٨٢٠ ر.س — أرسل تذكيراً اليوم.',
              'تأمين المركبات منتهٍ منذ ١٢ يوماً — أعلى مخاطرة امتثال هذا الأسبوع.',
            ].map((l, i) => (
              <p key={i} className="flex items-start gap-2.5 rounded-xl bg-sand px-4 py-3 text-[13px] leading-7 text-foreground/85">
                <Sparkles className="mt-1 h-3.5 w-3.5 shrink-0 text-accent" /> {l}
              </p>
            ))}
          </div>
        </Panel>
        <Panel title="توقعات الأسبوع القادم">
          <div className="mt-4 flex h-32 items-end gap-2.5">
            {[62, 70, 55, 82, 100, 118, 92].map((h, i) => (
              <div key={i} className="flex flex-1 flex-col items-center gap-2">
                <motion.div initial={{ height: 0 }} animate={{ height: `${(h / 118) * 100}%` }} transition={{ delay: i * 0.05 }}
                  className={`w-full rounded-t-lg ${i === 5 ? 'bg-accent' : 'bg-brand/40'}`} />
                <span className="text-[10px] text-muted">{WEEK[i].d}</span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-[12px] leading-7 text-muted">
            التوقع مبني على آخر ٨ أسابيع من مبيعاتك ومواسم الطلب في قطاع {sectorName}.
          </p>
        </Panel>
      </div>
    </div>
  );
}
