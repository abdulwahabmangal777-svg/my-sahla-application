import { useMemo, useState } from 'react';
import { Search, MapPin, Star, BadgeCheck, ArrowLeft, Store } from 'lucide-react';
import { PageHero, Button, Card, Reveal } from '../components/ui';
import { LISTINGS } from '../lib/data';

const SECTORS = ['الكل', 'مطاعم', 'تجزئة', 'خدمات', 'نقل', 'ضيافة'];
const CITIES = ['كل المدن', 'الرياض', 'جدة', 'الدمام', 'الخبر', 'مكة', 'بريدة', 'الجبيل', 'أبها'];

export default function Marketplace() {
  const [q, setQ] = useState('');
  const [sector, setSector] = useState('الكل');
  const [city, setCity] = useState('كل المدن');
  const [verifiedOnly, setVerifiedOnly] = useState(false);

  const results = useMemo(() => LISTINGS.filter((l) => {
    const okQ = !q || l.name.includes(q) || l.desc.includes(q) || l.tags.some((t) => t.includes(q));
    const okS = sector === 'الكل' || l.sector === sector;
    const okC = city === 'كل المدن' || l.city === city;
    const okV = !verifiedOnly || l.verified;
    return okQ && okS && okC && okV;
  }), [q, sector, city, verifiedOnly]);

  return (
    <>
      <PageHero
        eyebrow="سوق سَهلة"
        title="اكتشف المنشآت التي تعمل بـ سَهلة"
        sub="مطاعم، محلات، ورش وشركات نقل موثّقة — تواصل معها مباشرة واطلب خدمتها."
      >
        <div className="flex max-w-xl items-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-4 py-3">
          <Search className="h-4 w-4 text-accent" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="ابحث عن منشأة، خدمة أو مدينة..."
            className="w-full bg-transparent text-sm text-sand placeholder:text-sand/40 focus:outline-none"
          />
        </div>
      </PageHero>

      <section className="grain py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-5">
          <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-line bg-white/60 p-4">
            <div className="flex flex-wrap gap-1.5">
              {SECTORS.map((s) => (
                <button
                  key={s}
                  onClick={() => setSector(s)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${sector === s ? 'bg-brand text-sand' : 'bg-sand-2 text-brand hover:bg-line'}`}
                >{s}</button>
              ))}
            </div>
            <span className="hidden h-6 w-px bg-line sm:block" />
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="rounded-lg border border-line bg-white px-3 py-1.5 text-xs font-semibold text-brand focus:outline-none"
            >
              {CITIES.map((c) => <option key={c}>{c}</option>)}
            </select>
            <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-brand">
              <input type="checkbox" checked={verifiedOnly} onChange={(e) => setVerifiedOnly(e.target.checked)} className="h-4 w-4 accent-[#0E4D3C]" />
              موثّقة فقط
            </label>
            <span className="mr-auto text-xs text-muted">{results.length} نتيجة</span>
          </div>

          {results.length === 0 ? (
            <div className="mt-10 rounded-3xl border border-dashed border-line bg-white/50 py-20 text-center">
              <Store className="mx-auto h-8 w-8 text-line" />
              <p className="mt-4 font-semibold text-ink">لا توجد نتائج مطابقة</p>
              <p className="mt-1 text-sm text-muted">جرّب كلمة أخرى أو أزل بعض الفلاتر.</p>
            </div>
          ) : (
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((l, i) => (
                <Reveal key={l.name} delay={(i % 3) * 0.05}>
                  <Card className="h-full">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="flex items-center gap-1.5 text-base font-semibold text-ink">
                          {l.name}
                          {l.verified && <BadgeCheck className="h-4 w-4 text-brand" />}
                        </h3>
                        <p className="mt-1 flex items-center gap-1 text-xs text-muted">
                          <MapPin className="h-3 w-3" /> {l.city} · {l.sector}
                        </p>
                      </div>
                      <span className="flex items-center gap-1 rounded-lg bg-sand-2 px-2 py-1 text-xs font-semibold text-brand">
                        <Star className="h-3 w-3 fill-accent text-accent" /> {l.rating.toLocaleString('ar-EG')}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-7 text-muted">{l.desc}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {l.tags.map((t) => <span key={t} className="rounded-lg bg-sand-2 px-2 py-1 text-[11px] text-brand">{t}</span>)}
                    </div>
                    <button className="mt-5 flex w-full items-center justify-center gap-1.5 rounded-xl border border-brand/20 py-2.5 text-sm font-semibold text-brand transition hover:bg-brand hover:text-sand">
                      عرض المنشأة <ArrowLeft className="h-3.5 w-3.5" />
                    </button>
                  </Card>
                </Reveal>
              ))}
            </div>
          )}

          <div className="mt-14 flex flex-wrap items-center justify-between gap-5 rounded-3xl bg-brand px-8 py-8">
            <div>
              <p className="font-display text-xl font-semibold text-sand">أضف منشأتك إلى السوق</p>
              <p className="mt-1 text-sm text-sand/70">متاح مجاناً لمشتركي باقة الاحتراف — عملاء جدد يصلون إليك مباشرة.</p>
            </div>
            <Button to="/register" variant="gold">أضف منشأتك <ArrowLeft className="h-4 w-4" /></Button>
          </div>
        </div>
      </section>
    </>
  );
}
