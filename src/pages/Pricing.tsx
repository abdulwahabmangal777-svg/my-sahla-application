import { useState } from 'react';
import { Check, ArrowLeft, Sparkles } from 'lucide-react';
import { PageHero, Button, Reveal, SectionTitle } from '../components/ui';
import { PLANS, FAQS } from '../lib/data';
import { Link } from 'react-router-dom';

const COMPARE = [
  ['عدد المستخدمين', '١', '٥', '٢٠', 'غير محدود'],
  ['الفروع', '١', '٢', 'غير محدود', 'غير محدود'],
  ['الفواتير الإلكترونية', '٥٠ شهرياً', 'غير محدود', 'غير محدود', 'غير محدود'],
  ['المخزون والموردون', '—', '✓', '✓', '✓'],
  ['العمليات والموظفون', '—', '✓', '✓', '✓'],
  ['تنبيهات الوثائق', 'أساسي', '✓', '✓', '✓'],
  ['مدير الأعمال الذكي', '—', 'محدود', '✓', '✓'],
  ['حساب في السوق', '—', '—', '✓', '✓'],
  ['الدعم', 'بريد', '٤ ساعات', 'مدير حساب', '٢٤/٧'],
];

export default function Pricing() {
  const [yearly, setYearly] = useState(false);
  const planFaqs = FAQS.filter((f) => f.cat === 'الاشتراك' || f.cat === 'البداية').slice(0, 4);

  return (
    <>
      <PageHero
        eyebrow="الأسعار"
        title="أسعار واضحة، بدون مفاجآت"
        sub="ابدأ مجاناً وارتقِ عندما يكبر عملك. كل الباقات تشمل التحديثات والنسخ الاحتياطي والدعم بالعربية."
      >
        <div className="inline-flex items-center gap-1 rounded-2xl border border-white/15 bg-white/5 p-1.5">
          <button onClick={() => setYearly(false)} className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${!yearly ? 'bg-accent text-ink' : 'text-sand/70'}`}>شهري</button>
          <button onClick={() => setYearly(true)} className={`flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${yearly ? 'bg-accent text-ink' : 'text-sand/70'}`}>
            سنوي <span className="rounded-md bg-brand/40 px-1.5 py-0.5 text-[10px] text-accent-200">شهران مجاناً</span>
          </button>
        </div>
      </PageHero>

      <section className="grain py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5">
          <div className="grid gap-4 lg:grid-cols-4 md:grid-cols-2">
            {PLANS.map((p, i) => {
              const price = p.monthly === null ? null : yearly ? Math.round(p.monthly * 10) : p.monthly;
              return (
                <Reveal key={p.id} delay={i * 0.06}>
                  <div className={`flex h-full flex-col rounded-3xl border p-6 transition-all duration-300 ${
                    p.featured ? 'border-accent bg-ink text-sand shadow-[0_30px_60px_-30px_rgba(11,31,26,0.8)]' : 'border-line bg-white/70 hover:border-accent/50'
                  }`}>
                    <div className="flex items-center justify-between">
                      <h3 className={`text-lg font-semibold ${p.featured ? 'text-sand' : 'text-ink'}`}>{p.name}</h3>
                      <span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${p.featured ? 'bg-accent text-ink' : 'bg-sand-2 text-brand'}`}>{p.tag}</span>
                    </div>
                    <p className={`mt-2 text-sm leading-7 ${p.featured ? 'text-sand/60' : 'text-muted'}`}>{p.desc}</p>
                    <div className="mt-6 flex items-end gap-2">
                      {price === null ? (
                        <span className={`font-display text-3xl font-semibold ${p.featured ? 'text-sand' : 'text-ink'}`}>حسب الطلب</span>
                      ) : (
                        <>
                          <span className={`font-display text-4xl font-bold ${p.featured ? 'text-accent' : 'text-ink'}`}>{price === 0 ? '٠' : price.toLocaleString('ar-EG')}</span>
                          <span className={`pb-1.5 text-xs ${p.featured ? 'text-sand/50' : 'text-muted'}`}>ر.س / {yearly ? 'سنة' : 'شهر'}</span>
                        </>
                      )}
                    </div>
                    <ul className="mt-6 grid flex-1 gap-2.5">
                      {p.features.map((f) => (
                        <li key={f} className={`flex items-start gap-2 text-[13px] leading-6 ${p.featured ? 'text-sand/75' : 'text-foreground/80'}`}>
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" /> {f}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-7">
                      <Button
                        to={p.monthly === null ? '/contact' : '/register'}
                        variant={p.featured ? 'gold' : 'outline'}
                        className="w-full"
                      >
                        {p.monthly === null ? 'تواصل مع المبيعات' : p.monthly === 0 ? 'ابدأ مجاناً' : 'اشترك الآن'}
                      </Button>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-16 overflow-hidden rounded-3xl border border-line bg-white">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm">
                <thead>
                  <tr className="bg-sand-2 text-ink">
                    <th className="px-5 py-4 text-right font-semibold">مقارنة الباقات</th>
                    {PLANS.map((p) => <th key={p.id} className="px-5 py-4 font-semibold">{p.name}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {COMPARE.map((row, i) => (
                    <tr key={row[0]} className={i % 2 ? 'bg-sand/50' : ''}>
                      {row.map((cell, j) => (
                        <td key={j} className={`px-5 py-3.5 ${j === 0 ? 'text-right font-medium text-foreground/85' : 'text-center text-muted'}`}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-16 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
            <SectionTitle eyebrow="أسئلة متكررة" title="قبل أن تشترك" sub={<>لم تجد إجابتك؟ <Link to="/help" className="font-semibold text-brand underline decoration-accent underline-offset-4">زر قاعدة المعرفة</Link></>} />
            <div className="grid gap-3">
              {planFaqs.map((f) => (
                <div key={f.q} className="rounded-2xl border border-line bg-white/70 p-5">
                  <p className="font-semibold text-ink">{f.q}</p>
                  <p className="mt-2 text-sm leading-7 text-muted">{f.a}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 flex flex-wrap items-center justify-between gap-6 rounded-3xl bg-brand p-8 sm:p-10">
            <div className="flex items-start gap-4">
              <Sparkles className="mt-1 h-6 w-6 text-accent" />
              <div>
                <p className="font-display text-xl font-semibold text-sand">غير متأكد من الباقة المناسبة؟</p>
                <p className="mt-1 text-sm text-sand/70">أخبرنا بنوع عملك وعدد فروعك ونرشح لك الأنسب خلال يوم عمل.</p>
              </div>
            </div>
            <Button to="/contact" variant="gold">اطلب توصية <ArrowLeft className="h-4 w-4" /></Button>
          </div>
        </div>
      </section>
    </>
  );
}
