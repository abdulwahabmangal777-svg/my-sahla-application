import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Check } from 'lucide-react';
import { PageHero, Card, Reveal, SectionTitle, Button } from '../components/ui';
import { SECTORS } from '../lib/data';

const FILTERS = [
  { id: 'all', label: 'الكل' },
  { id: 'mvp', label: 'متاح الآن' },
  { id: 'next', label: 'قريباً' },
] as const;

export default function Businesses() {
  const [f, setF] = useState<'all' | 'mvp' | 'next'>('all');
  const list = SECTORS.filter((s) => f === 'all' || s.group === f);

  return (
    <>
      <PageHero
        eyebrow="القطاعات"
        title="أيّ عمل؟ سَهلة تتشكّل حوله"
        sub="مطاعم، محلات، فنادق، نقل، ورش، خدمات، مقاولات — كل قطاع يحصل على شاشات وتقارير وتنبيهات تخصّه."
      >
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((x) => (
            <button
              key={x.id}
              onClick={() => setF(x.id)}
              className={`rounded-xl border px-4 py-2 text-sm font-medium transition ${
                f === x.id ? 'border-accent bg-accent text-ink' : 'border-white/20 text-sand/70 hover:bg-white/10'
              }`}
            >
              {x.label}
            </button>
          ))}
        </div>
      </PageHero>

      <section className="grain py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 3) * 0.06}>
                <Card className="h-full">
                  <div className="flex items-start justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-sand-2 text-brand">
                      <s.icon className="h-5 w-5" />
                    </span>
                    <span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${s.group === 'mvp' ? 'bg-brand/10 text-brand' : 'bg-accent/15 text-accent'}`}>
                      {s.group === 'mvp' ? 'متاح الآن' : 'قريباً'}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-ink">{s.name}</h3>
                  <p className="text-[11px] tracking-wide text-accent" dir="ltr">{s.en}</p>
                  <p className="mt-3 text-sm leading-7 text-muted">{s.blurb}</p>
                  <ul className="mt-4 grid gap-1.5">
                    {s.examples.map((e) => (
                      <li key={e} className="flex items-center gap-2 text-[13px] text-foreground/75">
                        <Check className="h-3.5 w-3.5 text-accent" /> {e}
                      </li>
                    ))}
                  </ul>
                  {s.link ? (
                    <Link to={s.link} className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:text-accent">
                      صفحة الحل <ArrowLeft className="h-3.5 w-3.5" />
                    </Link>
                  ) : (
                    <Link to="/contact" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-brand">
                      احجز مكانك في القائمة <ArrowLeft className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </Card>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 grid items-center gap-8 rounded-3xl border border-line bg-white/70 p-8 lg:grid-cols-2 sm:p-12">
            <SectionTitle
              eyebrow="لم تجد قطاعك؟"
              title="أخبرنا بطبيعة عملك ونبني لك التهيئة المناسبة"
              sub="فريقنا يضيف قطاعاً جديداً كل شهر بناءً على طلبات أصحاب الأعمال."
            />
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Button to="/contact">تحدث مع فريقنا</Button>
              <Button to="/register" variant="outline">سجّل منشأتك</Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
