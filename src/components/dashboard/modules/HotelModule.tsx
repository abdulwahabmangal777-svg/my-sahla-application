import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Hotel, BedDouble, CalendarCheck, LogIn, LogOut, Sparkles, Wrench,
  Users, CircleDollarSign, Percent, Plus, TrendingUp,
} from 'lucide-react';
import { ActionBtn, DataTable, Kpi, ModuleHead, Panel, Pill, ProgressRow, Tabs } from '../kit';
import {
  BOOKINGS, HOTEL_KPIS, HOUSEKEEPING, MAINTENANCE, ROOMS, ROOM_TYPES,
} from '../../../lib/hotel';
import { CRM } from '../../../lib/crm';
import { ar, money } from '../../../lib/store';

type Tab = 'overview' | 'rooms' | 'types' | 'availability' | 'bookings' | 'frontdesk' | 'guests' | 'housekeeping' | 'maintenance';

const ROOM_TONE = {
  'مشغولة': 'border-brand bg-brand text-sand',
  'متاحة': 'border-line bg-white text-ink',
  'تنظيف': 'border-accent bg-accent/15 text-ink',
  'صيانة': 'border-red-300 bg-red-50 text-red-600',
} as const;

export default function HotelModule() {
  const [tab, setTab] = useState<Tab>('overview');

  const totalRooms = ROOM_TYPES.reduce((s, r) => s + r.total, 0);
  const occupied = ROOM_TYPES.reduce((s, r) => s + r.occupied, 0);

  return (
    <div>
      <ModuleHead icon={Hotel} title="وحدة الفنادق" en="Hotel Module · Later phase">
        <Pill tone="accent">مرحلة لاحقة · معاينة</Pill>
        <ActionBtn label="حجز جديد" icon={Plus} />
      </ModuleHead>

      <div className="mt-6">
        <Tabs<Tab>
          value={tab} onChange={setTab}
          tabs={[
            { id: 'overview', label: 'نظرة عامة' },
            { id: 'rooms', label: 'الغرف', badge: ROOMS.length },
            { id: 'types', label: 'أنواع الغرف' },
            { id: 'availability', label: 'الإتاحة' },
            { id: 'bookings', label: 'الحجوزات', badge: BOOKINGS.length },
            { id: 'frontdesk', label: 'الوصول والمغادرة' },
            { id: 'guests', label: 'ملفات النزلاء' },
            { id: 'housekeeping', label: 'الإشراف الداخلي' },
            { id: 'maintenance', label: 'الصيانة', badge: MAINTENANCE.filter((m) => m.state !== 'مغلق').length },
          ]}
        />
      </div>

      <div className="mt-5 grid gap-4">
        {tab === 'overview' && (
          <>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <Kpi label="نسبة الإشغال" value={`٪${ar(HOTEL_KPIS.occupancy)}`} delta="٪٦+ عن الأسبوع الماضي" up icon={Percent} featured />
              <Kpi label="متوسط سعر الليلة (ADR)" value={money(HOTEL_KPIS.adr)} delta="٪٤+" up icon={CircleDollarSign} />
              <Kpi label="RevPAR" value={money(HOTEL_KPIS.revpar)} delta="إيراد لكل غرفة متاحة" up icon={TrendingUp} accent />
              <Kpi label="الغرف المشغولة" value={`${ar(occupied)} / ${ar(totalRooms)}`} delta={`${ar(HOTEL_KPIS.inHouse)} نزيلاً · ${ar(HOTEL_KPIS.arrivals)} وصول`} up icon={Users} />
            </div>
            <div className="grid gap-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
              <Panel title="الإشغال حسب نوع الغرفة">
                <div className="mt-4 grid gap-3.5">
                  {ROOM_TYPES.map((r) => (
                    <ProgressRow
                      key={r.id} label={r.name}
                      right={`${ar(r.occupied)}/${ar(r.total)} · ${money(r.rate)}`}
                      value={(r.occupied / r.total) * 100}
                      tone={(r.occupied / r.total) > 0.85 ? 'accent' : 'brand'}
                    />
                  ))}
                </div>
              </Panel>
              <Panel title="حركة اليوم">
                <div className="mt-4 grid gap-2.5">
                  {[
                    { i: LogIn, k: 'تسجيل وصول متوقع', v: ar(HOTEL_KPIS.arrivals), tone: 'text-brand' },
                    { i: LogOut, k: 'مغادرة اليوم', v: ar(HOTEL_KPIS.departures), tone: 'text-accent' },
                    { i: Sparkles, k: 'غرف قيد التنظيف', v: ar(ROOMS.filter((r) => r.state === 'تنظيف').length), tone: 'text-muted' },
                    { i: Wrench, k: 'بلاغات صيانة مفتوحة', v: ar(MAINTENANCE.filter((m) => m.state !== 'مغلق').length), tone: 'text-red-500' },
                  ].map((r) => (
                    <div key={r.k} className="flex items-center gap-3 rounded-xl bg-sand px-4 py-3">
                      <r.i className={`h-4 w-4 ${r.tone}`} />
                      <span className="text-[12.5px] text-foreground/85">{r.k}</span>
                      <span className="mr-auto font-display text-base font-bold text-ink">{r.v}</span>
                    </div>
                  ))}
                </div>
              </Panel>
            </div>
          </>
        )}

        {tab === 'rooms' && (
          <Panel title="خريطة الغرف">
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-5">
              {ROOMS.map((r, i) => (
                <motion.div
                  key={r.no}
                  initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.03 }}
                  className={`rounded-2xl border p-4 ${ROOM_TONE[r.state]}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-lg font-bold">{r.no}</span>
                    <BedDouble className="h-4 w-4 opacity-60" />
                  </div>
                  <p className="mt-1 text-[10.5px] opacity-70">{r.type}</p>
                  <p className="mt-2 text-[11px] font-semibold">{r.state}</p>
                  {r.guest && <p className="mt-1 truncate text-[10px] opacity-75">{r.guest}</p>}
                  {r.out && <p className="text-[10px] opacity-60">مغادرة: {r.out}</p>}
                </motion.div>
              ))}
            </div>
          </Panel>
        )}

        {tab === 'types' && (
          <Panel title="أنواع الغرف والأسعار">
            <div className="mt-3">
              <DataTable
                head={['النوع', 'الأسرّة', 'السعر لليلة', 'الإجمالي', 'مشغول', 'نسبة الإشغال']}
                rows={ROOM_TYPES.map((r) => [
                  <span className="font-semibold text-ink">{r.name}</span>,
                  <span className="text-muted">{r.beds}</span>, money(r.rate), ar(r.total), ar(r.occupied),
                  <Pill tone={(r.occupied / r.total) > 0.85 ? 'accent' : 'brand'}>٪{ar(Math.round((r.occupied / r.total) * 100))}</Pill>,
                ])}
              />
            </div>
          </Panel>
        )}

        {tab === 'availability' && (
          <Panel title="الإتاحة خلال الأيام القادمة" hint="غرف متاحة">
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[620px] text-[12px]">
                <thead>
                  <tr className="text-right text-[10.5px] text-muted">
                    <th className="px-3 py-2">النوع</th>
                    {['اليوم', 'غداً', '٢ سبت', '٣ سبت', '٤ سبت', '٥ سبت', '٦ سبت'].map((d) => (
                      <th key={d} className="px-2 py-2 text-center">{d}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {ROOM_TYPES.map((r) => (
                    <tr key={r.id} className="border-t border-line">
                      <td className="px-3 py-3 font-semibold text-ink">{r.name}</td>
                      {[0, 1, 2, 3, 4, 5, 6].map((d) => {
                        const free = Math.max(0, r.total - r.occupied - ((d * 3) % 4) + (d % 2));
                        return (
                          <td key={d} className="px-2 py-2 text-center">
                            <span className={`inline-grid h-8 w-full min-w-9 place-items-center rounded-lg text-[11px] font-semibold ${
                              free === 0 ? 'bg-red-100 text-red-600' : free <= 2 ? 'bg-accent/20 text-accent' : 'bg-brand/10 text-brand'
                            }`}>{ar(free)}</span>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-[11px] text-muted">التقويم يمنع الحجز المزدوج نهائياً — أي حجز يقفل الغرفة فوراً على كل القنوات.</p>
          </Panel>
        )}

        {tab === 'bookings' && (
          <Panel title="الحجوزات">
            <div className="mt-3">
              <DataTable
                min={820}
                head={['المرجع', 'النزيل', 'الجوال', 'الغرفة', 'الليالي', 'من - إلى', 'الإجمالي', 'القناة', 'الحالة']}
                rows={BOOKINGS.map((b) => [
                  <span dir="ltr" className="font-semibold text-ink">{b.ref}</span>, b.guest,
                  <span dir="ltr" className="text-muted">{b.phone}</span>, b.room, ar(b.nights),
                  <span className="text-muted">{b.from} — {b.to}</span>, money(b.total),
                  <Pill tone="muted">{b.channel}</Pill>,
                  <Pill tone={b.state === 'وصل' ? 'brand' : b.state === 'مؤكد' ? 'accent' : b.state === 'ملغي' ? 'red' : 'muted'}>{b.state}</Pill>,
                ])}
              />
            </div>
          </Panel>
        )}

        {tab === 'frontdesk' && (
          <div className="grid gap-4 lg:grid-cols-2">
            <Panel title="تسجيل الوصول (Check-in)" action={<Pill tone="brand">{ar(HOTEL_KPIS.arrivals)} متوقع</Pill>}>
              <ul className="mt-4 grid gap-2.5">
                {BOOKINGS.filter((b) => b.state === 'مؤكد').concat(BOOKINGS.filter((b) => b.state === 'وصل').slice(0, 2)).map((b) => (
                  <li key={b.ref + b.state} className="flex flex-wrap items-center gap-3 rounded-xl bg-sand px-4 py-3">
                    <LogIn className="h-4 w-4 shrink-0 text-brand" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[13px] font-semibold text-ink">{b.guest}</p>
                      <p className="text-[10px] text-muted">غرفة {b.room} · {ar(b.nights)} ليالٍ · {b.from}</p>
                    </div>
                    <button className={`rounded-lg px-3 py-1.5 text-[11px] font-semibold ${b.state === 'وصل' ? 'bg-sand-2 text-muted' : 'bg-brand text-sand hover:bg-brand-600'}`}>
                      {b.state === 'وصل' ? 'مُسجّل' : 'تسجيل وصول'}
                    </button>
                  </li>
                ))}
              </ul>
            </Panel>
            <Panel title="المغادرة (Check-out)" action={<Pill tone="accent">{ar(HOTEL_KPIS.departures)} اليوم</Pill>}>
              <ul className="mt-4 grid gap-2.5">
                {ROOMS.filter((r) => r.guest).map((r) => (
                  <li key={r.no} className="flex flex-wrap items-center gap-3 rounded-xl bg-sand px-4 py-3">
                    <LogOut className="h-4 w-4 shrink-0 text-accent" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[13px] font-semibold text-ink">{r.guest}</p>
                      <p className="text-[10px] text-muted">غرفة {r.no} · مغادرة {r.out}</p>
                    </div>
                    <button className="rounded-lg bg-sand-2 px-3 py-1.5 text-[11px] font-semibold text-brand hover:bg-brand hover:text-sand">إقفال الحساب</button>
                  </li>
                ))}
              </ul>
            </Panel>
          </div>
        )}

        {tab === 'guests' && (
          <Panel title="ملفات النزلاء" hint="Guest profiles · مرتبطة بـ CRM">
            <div className="mt-3">
              <DataTable
                head={['النزيل', 'الجوال', 'الإقامات', 'إجمالي الإنفاق', 'الرصيد', 'نقاط الولاء']}
                rows={CRM.map((c) => [
                  <span className="font-semibold text-ink">{c.name}</span>,
                  <span dir="ltr" className="text-muted">{c.phone}</span>, ar(Math.max(1, Math.round(c.orders / 4))),
                  money(c.totalSpending),
                  c.outstanding ? <span className="font-semibold text-red-500">{money(c.outstanding)}</span> : <Pill tone="brand">مسدد</Pill>,
                  <span className="font-semibold text-accent">{ar(c.loyaltyPoints)}</span>,
                ])}
              />
            </div>
          </Panel>
        )}

        {tab === 'housekeeping' && (
          <Panel title="الإشراف الداخلي (Housekeeping)">
            <div className="mt-3">
              <DataTable
                head={['الغرفة', 'المهمة', 'الفريق', 'الأولوية', 'الحالة']}
                rows={HOUSEKEEPING.map((h) => [
                  <span className="font-semibold text-ink">غرفة {h.room}</span>, h.task,
                  <Pill tone="muted">{h.assignee}</Pill>,
                  <Pill tone={h.priority === 'عاجل' ? 'accent' : 'muted'}>{h.priority}</Pill>,
                  <Pill tone={h.state === 'مكتمل' ? 'brand' : h.state === 'جارٍ' ? 'accent' : 'muted'}>{h.state}</Pill>,
                ])}
              />
            </div>
          </Panel>
        )}

        {tab === 'maintenance' && (
          <Panel title="بلاغات الصيانة" action={<ActionBtn label="بلاغ جديد" icon={Plus} variant="ghost" />}>
            <div className="mt-3">
              <DataTable
                head={['الغرفة', 'العطل', 'تاريخ البلاغ', 'الحالة']}
                rows={MAINTENANCE.map((m) => [
                  <span className="font-semibold text-ink">غرفة {m.room}</span>, m.issue,
                  <span className="text-muted">{m.reported}</span>,
                  <Pill tone={m.state === 'مغلق' ? 'brand' : m.state === 'قيد الإصلاح' ? 'accent' : 'red'}>{m.state}</Pill>,
                ])}
              />
            </div>
          </Panel>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2 rounded-2xl border border-dashed border-line bg-white/60 px-5 py-4">
        <CalendarCheck className="h-4 w-4 text-accent" />
        <p className="text-[12.5px] leading-7 text-muted">
          وحدة الفنادق مجدولة لمرحلة لاحقة — الغرف، أنواعها، الإتاحة، الحجز، تسجيل الوصول والمغادرة، ملف النزيل، المدفوعات، الإشراف الداخلي والصيانة.
        </p>
      </div>
    </div>
  );
}
