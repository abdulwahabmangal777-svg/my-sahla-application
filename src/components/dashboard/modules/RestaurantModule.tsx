import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  UtensilsCrossed, ShoppingCart, LayoutGrid, ChefHat, Bike, Boxes, Users,
  UserCog, CircleDollarSign, Clock, CalendarClock, Plus, BookOpen, Flame,
} from 'lucide-react';
import { ActionBtn, DataTable, Kpi, ModuleHead, Panel, Pill, ProgressRow, Tabs } from '../kit';
import {
  DELIVERIES, KITCHEN, MENU, MENU_CATEGORIES, RESERVATIONS, TABLES,
} from '../../../lib/restaurant';
import { ORDERS, PRODUCTS } from '../../../lib/dashboardData';
import { CRM } from '../../../lib/crm';
import { STAFF } from '../../../lib/hr';
import { ar, money, type DashState } from '../../../lib/store';

type Tab = 'today' | 'orders' | 'tables' | 'kitchen' | 'delivery' | 'menu' | 'reservations' | 'inventory' | 'customers' | 'staff';

const TABLE_TONE = {
  'مشغولة': 'border-brand bg-brand text-sand',
  'متاحة': 'border-line bg-white text-ink',
  'محجوزة': 'border-accent bg-accent/15 text-ink',
  'تنظيف': 'border-dashed border-muted bg-sand-2 text-muted',
} as const;

export default function RestaurantModule({ state, onSale }: { state: DashState; onSale: () => void }) {
  const [tab, setTab] = useState<Tab>('today');
  const [cat, setCat] = useState('الكل');

  const busy = TABLES.filter((t) => t.state === 'مشغولة').length;
  const openTickets = KITCHEN.filter((k) => k.state !== 'جاهز').length;
  const onRoad = DELIVERIES.filter((d) => d.state !== 'مسلّم').length;
  const menuList = MENU.filter((m) => cat === 'الكل' || m.category === cat);

  return (
    <div>
      <ModuleHead icon={UtensilsCrossed} title="وحدة المطاعم" en="Restaurant Module">
        <ActionBtn label="طلب جديد" icon={ShoppingCart} onClick={onSale} />
      </ModuleHead>

      <div className="mt-6">
        <Tabs<Tab>
          value={tab} onChange={setTab}
          tabs={[
            { id: 'today', label: 'مبيعات اليوم' },
            { id: 'orders', label: 'الطلبات', badge: ORDERS.length },
            { id: 'tables', label: 'الطاولات', badge: busy },
            { id: 'kitchen', label: 'المطبخ', badge: openTickets },
            { id: 'delivery', label: 'التوصيل', badge: onRoad },
            { id: 'menu', label: 'المنيو' },
            { id: 'reservations', label: 'الحجوزات', badge: RESERVATIONS.length },
            { id: 'inventory', label: 'المخزون' },
            { id: 'customers', label: 'العملاء' },
            { id: 'staff', label: 'الطاقم' },
          ]}
        />
      </div>

      <div className="mt-5 grid gap-4">
        {tab === 'today' && (
          <>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <Kpi label="مبيعات اليوم" value={money(state.sales)} delta="٪١٢+" up icon={CircleDollarSign} featured />
              <Kpi label="الطلبات" value={ar(state.orders)} delta="٨ قيد التحضير" up icon={ShoppingCart} />
              <Kpi label="الطاولات المشغولة" value={`${ar(busy)} / ${ar(TABLES.length)}`} delta="إشغال ٪٣٣" up icon={LayoutGrid} />
              <Kpi label="متوسط الفاتورة" value={money(Math.round(state.sales / Math.max(state.orders, 1)))} delta="٪٩+" up icon={CircleDollarSign} accent />
            </div>
            <div className="grid gap-4 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
              <Panel title="الأكثر مبيعاً اليوم">
                <div className="mt-4 grid gap-3.5">
                  {[...MENU].sort((a, b) => b.sold - a.sold).slice(0, 5).map((m) => (
                    <ProgressRow key={m.id} label={m.name} right={`${ar(m.sold)} × · ${money(m.sold * m.price)}`} value={(m.sold / 61) * 100} />
                  ))}
                </div>
              </Panel>
              <Panel title="تكلفة الطبق والربحية">
                <div className="mt-3">
                  <DataTable
                    min={280}
                    head={['الطبق', 'السعر', 'التكلفة', 'الهامش']}
                    rows={MENU.slice(0, 5).map((m) => [
                      <span className="font-semibold text-ink">{m.name}</span>,
                      money(m.price), money(m.cost),
                      <Pill tone={(1 - m.cost / m.price) > 0.6 ? 'brand' : 'accent'}>٪{ar(Math.round((1 - m.cost / m.price) * 100))}</Pill>,
                    ])}
                  />
                </div>
              </Panel>
            </div>
          </>
        )}

        {tab === 'orders' && (
          <Panel title="طابور الطلبات" hint="Order queue">
            <div className="mt-3">
              <DataTable
                head={['الطلب', 'العميل', 'القناة', 'الإجمالي', 'الحالة', 'الوقت']}
                rows={ORDERS.map((o) => [
                  <span className="font-semibold text-ink">{o.id}</span>, o.customer,
                  <Pill tone="muted">{o.channel}</Pill>, money(o.total),
                  <Pill tone={o.status === 'مكتمل' ? 'brand' : o.status === 'ملغي' ? 'red' : 'accent'}>{o.status}</Pill>,
                  <span className="text-muted">{o.time}</span>,
                ])}
              />
            </div>
          </Panel>
        )}

        {tab === 'tables' && (
          <>
            <div className="grid gap-3 sm:grid-cols-4">
              <Kpi label="مشغولة" value={ar(busy)} delta="من ١٢ طاولة" up icon={LayoutGrid} featured />
              <Kpi label="متاحة" value={ar(TABLES.filter((t) => t.state === 'متاحة').length)} delta="جاهزة للاستقبال" up icon={LayoutGrid} />
              <Kpi label="محجوزة" value={ar(TABLES.filter((t) => t.state === 'محجوزة').length)} delta="للمساء" icon={CalendarClock} accent />
              <Kpi label="فواتير مفتوحة" value={money(TABLES.reduce((s, t) => s + (t.bill ?? 0), 0))} delta="قيد التحصيل" icon={CircleDollarSign} />
            </div>
            <Panel title="خريطة الصالة">
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
                {TABLES.map((t, i) => (
                  <motion.button
                    key={t.no}
                    initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.03 }}
                    className={`rounded-2xl border p-4 text-right transition hover:-translate-y-1 ${TABLE_TONE[t.state]}`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display text-lg font-bold">طاولة {t.no}</span>
                      <span className="text-[10px] opacity-70">{ar(t.seats)} مقاعد</span>
                    </div>
                    <p className="mt-2 text-[11px] font-semibold">{t.state}</p>
                    {t.since && <p className="mt-0.5 text-[10px] opacity-70">{t.guests ? `${ar(t.guests)} ضيوف · ` : ''}{t.since}</p>}
                    {t.bill != null && <p className="mt-1.5 text-[12px] font-bold">{money(t.bill)}</p>}
                  </motion.button>
                ))}
              </div>
            </Panel>
          </>
        )}

        {tab === 'kitchen' && (
          <>
            <div className="grid gap-3 sm:grid-cols-3">
              <Kpi label="تذاكر مفتوحة" value={ar(openTickets)} delta="في المطبخ الآن" icon={ChefHat} featured />
              <Kpi label="متوسط زمن التحضير" value="٨ دقائق" delta="٢ د أسرع من الأمس" up icon={Clock} />
              <Kpi label="تجاوز ١٠ دقائق" value={ar(2)} delta="يحتاج متابعة" icon={Flame} accent />
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {KITCHEN.map((k, i) => (
                <motion.div
                  key={k.id}
                  initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                  className={`rounded-2xl border p-5 ${
                    k.state === 'جاهز' ? 'border-brand/40 bg-brand/5'
                      : k.minutes > 10 ? 'border-red-300 bg-red-50' : 'border-line bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-base font-bold text-ink">{k.id}</span>
                    <Pill tone={k.state === 'جاهز' ? 'brand' : k.state === 'جديد' ? 'muted' : 'accent'}>{k.state}</Pill>
                  </div>
                  <p className="mt-1 text-[11px] text-muted">{k.source} · {k.where}</p>
                  <ul className="mt-3 grid gap-1.5">
                    {k.items.map((it, j) => (
                      <li key={j} className="flex items-start justify-between rounded-lg bg-sand px-3 py-2 text-[12.5px]">
                        <span className="text-foreground/85">
                          {it.name}
                          {it.note && <span className="mt-0.5 block text-[10px] text-accent">{it.note}</span>}
                        </span>
                        <span className="font-semibold text-ink">×{ar(it.qty)}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-3 flex items-center justify-between">
                    <span className={`flex items-center gap-1 text-[11px] font-semibold ${k.minutes > 10 ? 'text-red-500' : 'text-muted'}`}>
                      <Clock className="h-3 w-3" /> {ar(k.minutes)} دقيقة
                    </span>
                    <button className="rounded-lg bg-brand px-3 py-1.5 text-[11px] font-semibold text-sand hover:bg-brand-600">
                      {k.state === 'جاهز' ? 'تسليم' : 'تعليم جاهز'}
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </>
        )}

        {tab === 'delivery' && (
          <>
            <div className="grid gap-3 sm:grid-cols-3">
              <Kpi label="طلبات في الطريق" value={ar(onRoad)} delta="مندوبان نشطان" icon={Bike} featured />
              <Kpi label="متوسط زمن التوصيل" value="٢٤ دقيقة" delta="داخل المدينة" up icon={Clock} />
              <Kpi label="إيراد التوصيل" value={money(DELIVERIES.reduce((s, d) => s + d.total, 0))} delta="اليوم" up icon={CircleDollarSign} />
            </div>
            <Panel title="طلبات التوصيل">
              <div className="mt-3">
                <DataTable
                  head={['الطلب', 'المندوب', 'المنطقة', 'الوقت المتوقع', 'الإجمالي', 'الحالة']}
                  rows={DELIVERIES.map((d) => [
                    <span className="font-semibold text-ink">{d.id}</span>, d.driver,
                    <Pill tone="muted">{d.area}</Pill>,
                    <span className="text-muted">{d.eta}</span>, money(d.total),
                    <Pill tone={d.state === 'مسلّم' ? 'brand' : d.state === 'في الطريق' ? 'accent' : 'red'}>{d.state}</Pill>,
                  ])}
                />
              </div>
            </Panel>
          </>
        )}

        {tab === 'menu' && (
          <>
            <div className="flex flex-wrap gap-1.5">
              {['الكل', ...MENU_CATEGORIES].map((c) => (
                <button key={c} onClick={() => setCat(c)}
                  className={`rounded-xl px-3.5 py-2 text-[12px] font-semibold transition ${cat === c ? 'bg-brand text-sand' : 'bg-white text-brand hover:bg-sand-2'}`}>
                  {c}
                </button>
              ))}
              <button className="mr-auto inline-flex items-center gap-1.5 rounded-xl border border-dashed border-line px-3.5 py-2 text-[12px] font-semibold text-muted hover:border-accent hover:text-brand">
                <Plus className="h-3.5 w-3.5" /> صنف جديد
              </button>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {menuList.map((m) => (
                <div key={m.id} className={`rounded-2xl border p-5 ${m.available ? 'border-line bg-white' : 'border-dashed border-muted bg-sand-2'}`}>
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-[15px] font-semibold text-ink">{m.name}</h3>
                      <p className="mt-0.5 text-[11px] text-muted">{m.category}</p>
                    </div>
                    <Pill tone={m.available ? 'brand' : 'red'}>{m.available ? 'متاح' : 'غير متاح'}</Pill>
                  </div>
                  <div className="mt-3 flex items-end gap-3">
                    <span className="font-display text-xl font-bold text-brand">{money(m.price)}</span>
                    <span className="pb-1 text-[11px] text-muted">التكلفة {money(m.cost)}</span>
                  </div>
                  <div className="mt-3">
                    <p className="text-[10px] text-muted">الإضافات (Modifiers)</p>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {m.modifiers.map((x) => <span key={x} className="rounded-md bg-sand px-2 py-1 text-[10.5px] text-brand">{x}</span>)}
                    </div>
                  </div>
                  <p className="mt-3 border-t border-line pt-2.5 text-[11px] text-muted">مباع اليوم: <b className="text-ink">{ar(m.sold)}</b></p>
                </div>
              ))}
            </div>
          </>
        )}

        {tab === 'reservations' && (
          <Panel title="حجوزات اليوم" action={<ActionBtn label="حجز جديد" icon={CalendarClock} variant="ghost" />}>
            <div className="mt-3">
              <DataTable
                head={['الاسم', 'الجوال', 'الضيوف', 'الوقت', 'الطاولة', 'الحالة']}
                rows={RESERVATIONS.map((r) => [
                  <span className="font-semibold text-ink">{r.name}</span>,
                  <span dir="ltr" className="text-muted">{r.phone}</span>, ar(r.guests),
                  <span className="font-semibold text-brand">{r.time}</span>,
                  <Pill tone="muted">{r.table}</Pill>,
                  <Pill tone={r.state === 'مؤكد' ? 'brand' : 'accent'}>{r.state}</Pill>,
                ])}
              />
            </div>
          </Panel>
        )}

        {tab === 'inventory' && (
          <Panel title="مخزون المطبخ" action={<Pill tone="accent">٣ أصناف تحت الحد</Pill>}>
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
        )}

        {tab === 'customers' && (
          <Panel title="سجل العملاء" action={<span className="flex items-center gap-1.5 text-[11px] text-muted"><Users className="h-3.5 w-3.5" /> Customer history</span>}>
            <div className="mt-3">
              <DataTable
                head={['العميل', 'الجوال', 'الطلبات', 'إجمالي الإنفاق', 'آخر طلب', 'النقاط']}
                rows={CRM.map((c) => [
                  <span className="font-semibold text-ink">{c.name}</span>,
                  <span dir="ltr" className="text-muted">{c.phone}</span>, ar(c.orders), money(c.totalSpending),
                  <span className="text-muted">{c.lastOrder}</span>,
                  <span className="font-semibold text-accent">{ar(c.loyaltyPoints)}</span>,
                ])}
              />
            </div>
          </Panel>
        )}

        {tab === 'staff' && (
          <Panel title="طاقم اليوم" action={<span className="flex items-center gap-1.5 text-[11px] text-muted"><UserCog className="h-3.5 w-3.5" /> Staff</span>}>
            <div className="mt-3">
              <DataTable
                head={['الموظف', 'الدور', 'القسم', 'الرديّة', 'الحضور']}
                rows={STAFF.map((s) => [
                  <span className="font-semibold text-ink">{s.name}</span>, s.role,
                  <Pill tone="muted">{s.department}</Pill>,
                  <span className="text-muted">{s.shift}</span>,
                  <Pill tone={s.attendance === 'حاضر' ? 'brand' : s.attendance === 'متأخر' ? 'accent' : 'muted'}>{s.attendance}</Pill>,
                ])}
              />
            </div>
          </Panel>
        )}
      </div>

      {tab === 'today' && (
        <div className="mt-4 flex flex-wrap items-center gap-2 rounded-2xl border border-dashed border-line bg-white/60 px-5 py-4">
          <BookOpen className="h-4 w-4 text-accent" />
          <p className="text-[12.5px] text-muted">
            وحدة المطاعم تربط المنيو والطاولات والمطبخ والتوصيل مع المخزون والمالية تلقائياً — كل بيع يخصم مكونات الوصفة ويصدر فاتورة متوافقة.
          </p>
          <Boxes className="mr-auto h-4 w-4 text-muted" />
        </div>
      )}
    </div>
  );
}
