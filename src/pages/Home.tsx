import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft, X, Play, Check, Quote, ChevronLeft, ChevronRight, Star,
} from 'lucide-react';
import CommandCenter from '../components/CommandCenter';
import { Button, Card, Eyebrow, Reveal, SectionTitle } from '../components/ui';
import { MODULES, PROBLEMS, SECTORS, STATS } from '../lib/data';

const TOUR = [
  { t: 'سجّل منشأتك', d: 'اسم النشاط، القطاع، ورقم الجوال. تحصل على لوحة تحكم مهيّأة لنوع عملك خلال دقائق.' },
  { t: 'ارفع بياناتك القديمة', d: 'منتجات، عملاء، ووثائق من ملفات Excel أو صور — وسَهلة ترتّبها تلقائياً.' },
  { t: 'شغّل يومك من مكان واحد', d: 'بيع، فاتورة، مصروف، مهمة موظف، وحجز عميل — كلها تتحدّث مع بعضها فوراً.' },
  { t: 'اقرأ خلاصة يومك', d: 'مدير الأعمال الذكي يرسل لك أهم ٥ أمور: ما ربحت، ما نقص، وما يجب أن تفعله غداً.' },
];

const TESTIMONIALS = [
  { name: 'أبو فيصل', role: 'مالك بقالة وفرعين · الرياض', text: 'كنت أدير محليّ بأربعة دفاتر ومجموعات واتساب. اليوم أفتح سَهلة في الصباح وأعرف كل شيء خلال دقيقة.' },
  { name: 'منال الحربي', role: 'مؤسسة كافيه · جدة', text: 'تكلفة الطبق والرديات والفواتير في شاشة واحدة. وقفنا عن تخمين الأرباح آخر الشهر.' },
  { name: 'سلطان القحطاني', role: 'شركة نقل · الدمام', text: 'تنبيهات الاستمارات والتأمين وحدها وفّرت علينا غرامات أكثر من قيمة الاشتراك لسنة كاملة.' },
];

const BEFORE = ['واتساب للطلبات', 'دفتر للديون', 'إكسل للمخزون', 'برنامج للفواتير', 'ملف ورقي للرخص', 'ذاكرة المالك'];

export default function Home() {
  const [tourOpen, setTourOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [ti, setTi] = useState(0);

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-ink pt-28 pb-20 sm:pt-36">
        <div className="arabesque absolute inset-0" />
        <div className="absolute -top-32 right-1/4 h-96 w-96 rounded-full bg-brand-300/15 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
          <div>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <Eyebrow tone="light">منصة الأعمال السعودية الشاملة</Eyebrow>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.08 }}
              className="mt-6 text-[2.6rem] leading-[1.15] font-bold text-sand sm:text-6xl"
            >
              شغّل أعمالك <span className="relative inline-block text-accent">بسهولة.
                <svg className="absolute -bottom-2 right-0 w-full" height="10" viewBox="0 0 200 10" preserveAspectRatio="none">
                  <path d="M2 7 C60 1, 140 1, 198 6" stroke="#C8892E" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.65" />
                </svg>
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.18 }}
              className="mt-6 max-w-xl text-lg leading-9 text-sand/70"
            >
              إدارة المبيعات، العملاء، الفواتير، المخزون، الموظفين والوثائق من مكان واحد.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.28 }}
              className="mt-9 flex flex-wrap gap-3"
            >
              <Button to="/register" variant="gold">ابدأ مجاناً <ArrowLeft className="h-4 w-4" /></Button>
              <Button to="/login" variant="ghost">جرّب المنصة</Button>
              <button
                onClick={() => { setTourOpen(true); setStep(0); }}
                className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-sand/80 transition hover:text-accent"
              >
                <span className="grid h-8 w-8 place-items-center rounded-full border border-accent/40 text-accent"><Play className="h-3.5 w-3.5 fill-accent" /></span>
                شاهد كيف تعمل
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
              className="mt-10 grid max-w-lg grid-cols-2 gap-x-6 gap-y-3 border-t border-white/10 pt-6 sm:grid-cols-4"
            >
              {STATS.map((s) => (
                <div key={s.label}>
                  <p className="font-display text-xl font-semibold text-accent-200">{s.value}</p>
                  <p className="text-[11px] leading-5 text-sand/50">{s.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          <div className="[perspective:1400px]">
            <CommandCenter />
          </div>
        </div>

        <div className="relative mt-16 overflow-hidden border-y border-white/10 py-4">
          <div className="marquee-track flex w-max gap-10 text-sm text-sand/40">
            {[...Array(2)].map((_, k) => (
              <div key={k} className="flex gap-10">
                {['مطاعم', 'بقالات', 'ورش سيارات', 'محلات جوالات', 'مغاسل', 'شركات نقل', 'مخابز', 'صالونات', 'مواد بناء', 'مطابخ سحابية', 'قطع غيار', 'شركات توصيل'].map((x) => (
                  <span key={x + k} className="whitespace-nowrap">ـ {x}</span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROBLEMS */}
      <section className="grain relative py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionTitle
              eyebrow="لماذا سَهلة؟"
              title={<>خمس مشاكل توقف نمو أي منشأة — <span className="text-brand">وحلّ واحد</span></>}
              sub="أغلب أصحاب الأعمال لا تنقصهم الهمّة، بل ينقصهم نظام واحد يجمع كل شيء."
            />
            <div className="rounded-2xl border border-line bg-white/60 p-5 text-sm">
              <p className="mb-2 font-semibold text-ink">قبل سَهلة</p>
              <div className="flex max-w-sm flex-wrap gap-1.5">
                {BEFORE.map((b) => (
                  <span key={b} className="rounded-lg bg-sand-2 px-2 py-1 text-[11px] text-muted line-through decoration-accent/70">{b}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {PROBLEMS.map((p, i) => (
              <Reveal key={p.num} delay={i * 0.07}>
                <Card className="h-full">
                  <div className="flex items-start gap-4">
                    <span className="font-display grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-ink text-sm font-semibold text-accent-200">{p.num}</span>
                    <div>
                      <h3 className="text-base font-semibold text-ink">{p.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-muted">{p.pain}</p>
                      <p className="mt-3 flex items-start gap-2 border-t border-line pt-3 text-sm leading-7 text-brand">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-accent" />{p.fix}
                      </p>
                    </div>
                  </div>
                </Card>
              </Reveal>
            ))}
            <Reveal delay={0.35}>
              <div className="flex h-full flex-col justify-between rounded-2xl bg-brand p-6 text-sand">
                <div>
                  <p className="font-display text-2xl leading-relaxed font-semibold">كل أعمالك.<br />في مكان واحد.</p>
                  <p className="mt-3 text-sm text-sand/70" dir="ltr">Everything your business needs. In one place.</p>
                </div>
                <Link to="/features" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent-200 hover:text-accent">
                  استعرض الوحدات الثمانية <ArrowLeft className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* MODULES */}
      <section className="relative overflow-hidden bg-ink py-20 sm:py-28">
        <div className="grain absolute inset-0 opacity-25" />
        <div className="relative mx-auto max-w-7xl px-5">
          <SectionTitle
            tone="light"
            center
            eyebrow="نظام واحد · ثماني وحدات"
            title={<>من مركز قيادة واحد، تدير كل شيء</>}
            sub="كل وحدة تعمل وحدها، وكلها تتحدّث مع بعضها. بيع واحد يحدّث المخزون والمالية وملف العميل فوراً."
          />
          <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {MODULES.map((m, i) => (
              <Reveal key={m.id} delay={i * 0.05}>
                <div className="group h-full rounded-2xl border border-white/10 bg-white/5 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:bg-white/10">
                  <div className="flex items-center justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand text-accent-200 transition group-hover:bg-accent group-hover:text-ink">
                      <m.icon className="h-5 w-5" />
                    </span>
                    <span className="font-display text-xs text-sand/30">{m.num}</span>
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-sand">{m.ar}</h3>
                  <p className="text-[11px] tracking-wide text-accent/80" dir="ltr">{m.en}</p>
                  <p className="mt-3 text-[13px] leading-7 text-sand/60">{m.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button to="/features" variant="gold">تفاصيل كل ميزة <ArrowLeft className="h-4 w-4" /></Button>
          </div>
        </div>
      </section>

      {/* SECTORS */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5">
          <SectionTitle
            eyebrow="مصممة لقطاعك"
            title="ليس نظاماً عاماً — بل مهيّأ لنوع عملك"
            sub="عند التسجيل تختار قطاعك، فتظهر لك الشاشات والتقارير التي تحتاجها فعلاً فقط."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SECTORS.filter((s) => s.group === 'mvp').map((s, i) => (
              <Reveal key={s.slug} delay={i * 0.07}>
                <Card className="h-full">
                  <s.icon className="h-6 w-6 text-brand" />
                  <h3 className="mt-4 text-lg font-semibold text-ink">{s.name}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted">{s.blurb}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {s.examples.slice(0, 4).map((e) => (
                      <span key={e} className="rounded-lg bg-sand-2 px-2 py-1 text-[11px] text-brand">{e}</span>
                    ))}
                  </div>
                  <Link to={s.link ?? '/businesses'} className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:text-accent">
                    اعرف أكثر <ArrowLeft className="h-3.5 w-3.5" />
                  </Link>
                </Card>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-dashed border-line bg-white/50 px-6 py-5">
              <p className="text-sm text-muted">
                <span className="font-semibold text-ink">قريباً: </span>
                فنادق · عيادات · مقاولات · عقارات · مصانع · مستودعات · مكاتب مهنية · عمل حر
              </p>
              <Link to="/businesses" className="text-sm font-semibold text-brand hover:text-accent">كل القطاعات ←</Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="bg-sand-2 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5">
          <SectionTitle center eyebrow="كيف تعمل" title="أربع خطوات وأنت تدير منشأتك من شاشة واحدة" />
          <div className="mt-14 grid gap-6 md:grid-cols-4">
            {TOUR.map((s, i) => (
              <Reveal key={s.t} delay={i * 0.08}>
                <div className="relative">
                  <div className="flex items-center gap-3">
                    <span className="font-display grid h-9 w-9 place-items-center rounded-full bg-brand text-sm font-semibold text-sand">{i + 1}</span>
                    <span className="h-px flex-1 bg-line" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-ink">{s.t}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted">{s.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <Button onClick={() => { setTourOpen(true); setStep(0); }} variant="outline">
              <Play className="h-3.5 w-3.5" /> شاهد كيف تعمل
            </Button>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-5xl px-5">
          <SectionTitle center eyebrow="أصحاب أعمال مثلك" title="من عشرة تطبيقات إلى نظام واحد" />
          <div className="relative mt-12 rounded-3xl border border-line bg-white p-8 sm:p-12">
            <Quote className="absolute top-6 left-6 h-10 w-10 text-accent/25" />
            <AnimatePresence mode="wait">
              <motion.div
                key={ti}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
              >
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-accent text-accent" />)}
                </div>
                <p className="mt-5 text-xl leading-10 font-medium text-ink sm:text-2xl">«{TESTIMONIALS[ti].text}»</p>
                <p className="mt-6 text-sm font-semibold text-brand">{TESTIMONIALS[ti].name}</p>
                <p className="text-xs text-muted">{TESTIMONIALS[ti].role}</p>
              </motion.div>
            </AnimatePresence>
            <div className="mt-8 flex items-center gap-2">
              <button onClick={() => setTi((ti - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)} className="grid h-9 w-9 place-items-center rounded-full border border-line text-brand transition hover:bg-sand" aria-label="السابق">
                <ChevronRight className="h-4 w-4" />
              </button>
              <button onClick={() => setTi((ti + 1) % TESTIMONIALS.length)} className="grid h-9 w-9 place-items-center rounded-full border border-line text-brand transition hover:bg-sand" aria-label="التالي">
                <ChevronLeft className="h-4 w-4" />
              </button>
              <div className="mr-3 flex gap-1.5">
                {TESTIMONIALS.map((_, i) => (
                  <button key={i} onClick={() => setTi(i)} className={`h-1.5 rounded-full transition-all ${i === ti ? 'w-6 bg-accent' : 'w-1.5 bg-line'}`} aria-label={`رأي ${i + 1}`} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 pb-24">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-brand px-6 py-16 text-center sm:px-16">
          <div className="arabesque absolute inset-0 opacity-60" />
          <div className="floaty absolute -top-10 -left-10 h-40 w-40 rounded-full bg-accent/20 blur-2xl" />
          <div className="relative">
            <h2 className="font-display text-3xl leading-snug font-semibold text-sand sm:text-4xl">ابدأ اليوم ورتّب منشأتك خلال دقائق</h2>
            <p className="mx-auto mt-4 max-w-xl text-sand/75">مجانية للبداية · بدون بطاقة بنكية · دعم بالعربية</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button to="/register" variant="gold">ابدأ مجاناً <ArrowLeft className="h-4 w-4" /></Button>
              <Button to="/contact" variant="ghost">اطلب عرضاً تقديمياً</Button>
            </div>
          </div>
        </div>
      </section>

      {/* TOUR MODAL */}
      <AnimatePresence>
        {tourOpen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] grid place-items-center bg-ink/80 p-4 backdrop-blur-sm"
            onClick={() => setTourOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.94, y: 18 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl overflow-hidden rounded-3xl border border-line bg-sand"
            >
              <div className="flex items-center justify-between border-b border-line px-6 py-4">
                <p className="font-display text-sm font-semibold text-ink">جولة سريعة في سَهلة</p>
                <button onClick={() => setTourOpen(false)} className="grid h-8 w-8 place-items-center rounded-lg text-muted hover:bg-sand-2" aria-label="إغلاق">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="px-6 py-8">
                <div className="flex gap-1.5">
                  {TOUR.map((_, i) => (
                    <span key={i} className={`h-1 flex-1 rounded-full ${i <= step ? 'bg-accent' : 'bg-line'}`} />
                  ))}
                </div>
                <AnimatePresence mode="wait">
                  <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.25 }}>
                    <p className="mt-6 font-display text-xs text-accent">الخطوة {step + 1} من {TOUR.length}</p>
                    <h3 className="mt-2 text-2xl font-semibold text-ink">{TOUR[step].t}</h3>
                    <p className="mt-3 leading-8 text-muted">{TOUR[step].d}</p>
                  </motion.div>
                </AnimatePresence>
                <div className="mt-8 flex items-center justify-between">
                  <button
                    onClick={() => setStep(Math.max(0, step - 1))}
                    disabled={step === 0}
                    className="rounded-xl px-4 py-2.5 text-sm font-semibold text-muted disabled:opacity-40"
                  >السابق</button>
                  {step < TOUR.length - 1 ? (
                    <Button onClick={() => setStep(step + 1)}>التالي <ArrowLeft className="h-4 w-4" /></Button>
                  ) : (
                    <Button to="/register" variant="gold">ابدأ مجاناً <ArrowLeft className="h-4 w-4" /></Button>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
