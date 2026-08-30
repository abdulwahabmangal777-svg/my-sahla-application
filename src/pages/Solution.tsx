import { Navigate, useParams, Link } from 'react-router-dom';
import { ArrowLeft, Check, Quote } from 'lucide-react';
import { Button, Card, Eyebrow, Reveal, SectionTitle } from '../components/ui';
import { MODULES } from '../lib/data';

type Config = {
  name: string;
  en: string;
  image: string;
  title: string;
  sub: string;
  pains: string[];
  flow: { t: string; d: string }[];
  kpis: { v: string; l: string }[];
  modules: string[];
  quote: { text: string; by: string };
};

const CONFIG: Record<string, Config> = {
  restaurants: {
    name: 'المطاعم والمقاهي', en: 'Restaurants & Cafés', image: '/images/restaurants.jpg',
    title: 'مطعمك من أول طلب إلى آخر ريال',
    sub: 'طلبات الصالة والتوصيل، وصفات ومكونات، رديات الموظفين، وتكلفة الطبق الحقيقية — في نظام واحد.',
    pains: ['طلبات التوصيل تضيع بين الواتساب والهاتف', 'لا تعرف تكلفة الطبق الفعلية', 'هدر في المواد الخام بدون رقابة', 'رخصة البلدية والشهادات الصحية تنتهي فجأة'],
    flow: [
      { t: 'الطلب', d: 'كاشير سريع، طاولات، وطلبات توصيل تظهر مباشرة في شاشة المطبخ.' },
      { t: 'المطبخ', d: 'كل وصفة تخصم مكوناتها من المخزون تلقائياً عند البيع.' },
      { t: 'التحصيل', d: 'فاتورة إلكترونية متوافقة خلال ثانية، نقداً أو شبكة.' },
      { t: 'إقفال اليوم', d: 'تقرير الردية: المبيعات، الهدر، الأصناف الأكثر طلباً.' },
    ],
    kpis: [{ v: '٪٢٢', l: 'تقليل هدر المواد' }, { v: '٣٥ث', l: 'متوسط زمن الفاتورة' }, { v: '١٠٠٪', l: 'طلبات موثّقة' }],
    modules: ['sales', 'inventory', 'finance', 'operations'],
    quote: { text: 'توقفنا عن تخمين الأرباح. اليوم أعرف ربح كل طبق وكل ردية.', by: 'منال الحربي · مؤسسة كافيه · جدة' },
  },
  retail: {
    name: 'المحلات والتجزئة', en: 'Retail', image: '/images/retail.jpg',
    title: 'محلك مرتّب من الرف إلى الفاتورة',
    sub: 'نقطة بيع، باركود، مخزون فوري، موردون وديون عملاء — لمحل واحد أو عشرة فروع.',
    pains: ['لا تعرف ما نفد إلا عندما يطلبه الزبون', 'ديون العملاء في دفتر ورقي', 'فروع بأرقام مختلفة ولا مقارنة بينها', 'جرد سنوي مؤلم يوقف العمل'],
    flow: [
      { t: 'استلام البضاعة', d: 'أمر شراء للمورد وتسعير تلقائي وإضافة للمخزون.' },
      { t: 'البيع', d: 'مسح باركود، خصم، وفاتورة ضريبية خلال ثوانٍ.' },
      { t: 'المتابعة', d: 'تنبيه عند وصول الصنف لحد الطلب واقتراح أمر شراء.' },
      { t: 'القرار', d: 'مقارنة أداء الفروع وأربح الأصناف وأبطأها حركة.' },
    ],
    kpis: [{ v: '٪٣٠', l: 'تقليل نفاد الأصناف' }, { v: '٢ث', l: 'زمن إصدار الفاتورة' }, { v: '٠', l: 'ملفات إكسل' }],
    modules: ['sales', 'inventory', 'customers', 'finance'],
    quote: { text: 'أول مرة أعرف ربح الفرعين وأنا في السيارة.', by: 'أبو فيصل · مالك بقالة · الرياض' },
  },
  transport: {
    name: 'النقل والشاحنات', en: 'Transport & Logistics', image: '/images/transport.jpg',
    title: 'أسطولك ورحلاتك ووثائقك تحت السيطرة',
    sub: 'رحلات، سائقون، وقود وصيانة، استمارات وتأمين — مع تنبيهات قبل الانتهاء بوقت كافٍ.',
    pains: ['استمارة أو تأمين منتهٍ = غرامة وحجز', 'مصاريف وقود وصيانة بلا سجل', 'رحلات بدون تسعير دقيق للربحية', 'مستحقات السائقين محل خلاف'],
    flow: [
      { t: 'الرحلة', d: 'تسجيل الرحلة: المركبة، السائق، المسار والأجرة.' },
      { t: 'التكلفة', d: 'وقود، إطارات، صيانة ومخالفات تُربط بالمركبة.' },
      { t: 'الوثائق', d: 'استمارة، تأمين، فحص دوري ورخص مع عدّاد تنازلي.' },
      { t: 'الربحية', d: 'ربح كل شاحنة وكل عميل وكل مسار شهرياً.' },
    ],
    kpis: [{ v: '٠', l: 'وثيقة منتهية منسية' }, { v: '٪١٨', l: 'خفض تكلفة التشغيل' }, { v: '٢٤/٧', l: 'متابعة الأسطول' }],
    modules: ['operations', 'documents', 'finance', 'customers'],
    quote: { text: 'تنبيهات الاستمارات وحدها وفّرت علينا غرامات أكثر من قيمة الاشتراك.', by: 'سلطان القحطاني · شركة نقل · الدمام' },
  },
  hotels: {
    name: 'الفنادق والضيافة', en: 'Hotels & Hospitality', image: '/images/hotels.jpg',
    title: 'إشغال أعلى وتشغيل أهدأ',
    sub: 'حجوزات الغرف، تسجيل الوصول والمغادرة، الموارد والموظفون — للفنادق والشقق المفروشة والاستراحات.',
    pains: ['حجوزات مزدوجة بين الواتساب والمنصات', 'لا تعرف نسبة الإشغال إلا آخر الشهر', 'طلبات النزلاء بدون تتبع', 'عقود ورخص المنشأة متفرقة'],
    flow: [
      { t: 'الحجز', d: 'تقويم غرف مرئي يمنع الحجز المزدوج نهائياً.' },
      { t: 'الوصول', d: 'تسجيل النزيل والهوية والعربون خلال دقيقة.' },
      { t: 'الإقامة', d: 'طلبات الخدمة والتنظيف كمهام للفريق.' },
      { t: 'المغادرة', d: 'فاتورة موحدة وتقرير إشغال ومتوسط سعر الليلة.' },
    ],
    kpis: [{ v: '٪٩٢', l: 'دقة الإشغال' }, { v: '١ د', l: 'زمن تسجيل الوصول' }, { v: '٠', l: 'حجوزات مزدوجة' }],
    modules: ['operations', 'customers', 'finance', 'documents'],
    quote: { text: 'الإشغال والإيراد أمامي يومياً، لا آخر الشهر.', by: 'مدير فندق الرمال · أبها' },
  },
};

export default function Solution() {
  const { slug } = useParams();
  const cfg = slug ? CONFIG[slug] : undefined;
  if (!cfg) return <Navigate to="/businesses" replace />;
  const mods = MODULES.filter((m) => cfg.modules.includes(m.id));

  return (
    <>
      <section className="relative overflow-hidden bg-ink pt-28 pb-16 sm:pt-36 sm:pb-24">
        <img src={cfg.image} alt={cfg.name} className="absolute inset-0 h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-l from-ink via-ink/85 to-ink/60" />
        <div className="relative mx-auto max-w-7xl px-5">
          <Eyebrow tone="light">حلول سَهلة · {cfg.name}</Eyebrow>
          <h1 className="mt-5 max-w-3xl text-4xl leading-[1.2] font-semibold text-sand sm:text-5xl">{cfg.title}</h1>
          <p className="mt-5 max-w-2xl text-base leading-9 text-sand/70 sm:text-lg">{cfg.sub}</p>
          <p className="mt-2 text-xs tracking-[0.2em] text-accent/70" dir="ltr">{cfg.en}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button to="/register" variant="gold">ابدأ مجاناً <ArrowLeft className="h-4 w-4" /></Button>
            <Button to="/contact" variant="ghost">اطلب عرضاً لقطاعك</Button>
          </div>
          <div className="mt-12 grid max-w-2xl grid-cols-3 gap-4 border-t border-white/10 pt-6">
            {cfg.kpis.map((k) => (
              <div key={k.l}>
                <p className="font-display text-2xl font-semibold text-accent-200">{k.v}</p>
                <p className="text-[11px] text-sand/50">{k.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-2">
          <div>
            <SectionTitle eyebrow="الوجع اليومي" title={`ما يُتعب أصحاب ${cfg.name} فعلاً`} />
            <ul className="mt-8 grid gap-3">
              {cfg.pains.map((p) => (
                <li key={p} className="flex items-start gap-3 rounded-2xl border border-line bg-white/60 p-4 text-sm leading-7 text-foreground/80">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-accent" /> {p}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionTitle eyebrow="كيف تعمل سَهلة" title="دورة تشغيل واحدة مترابطة" />
            <div className="mt-8 grid gap-3">
              {cfg.flow.map((f, i) => (
                <Reveal key={f.t} delay={i * 0.06}>
                  <div className="flex gap-4 rounded-2xl bg-brand p-5 text-sand">
                    <span className="font-display grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent text-sm font-bold text-ink">{i + 1}</span>
                    <div>
                      <p className="font-semibold">{f.t}</p>
                      <p className="mt-1 text-sm leading-7 text-sand/70">{f.d}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-sand-2 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5">
          <SectionTitle center eyebrow="الوحدات الأكثر استخداماً" title={`ما يستخدمه ${cfg.name} يومياً`} />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {mods.map((m, i) => (
              <Reveal key={m.id} delay={i * 0.06}>
                <Card className="h-full">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-ink text-accent-200"><m.icon className="h-5 w-5" /></span>
                  <h3 className="mt-4 font-semibold text-ink">{m.ar}</h3>
                  <ul className="mt-3 grid gap-1.5">
                    {m.points.slice(0, 3).map((p) => (
                      <li key={p} className="flex items-center gap-2 text-[13px] text-muted"><Check className="h-3.5 w-3.5 text-accent" />{p}</li>
                    ))}
                  </ul>
                </Card>
              </Reveal>
            ))}
          </div>

          <div className="relative mt-14 rounded-3xl border border-line bg-white p-8 sm:p-12">
            <Quote className="absolute top-6 left-6 h-9 w-9 text-accent/25" />
            <p className="text-xl leading-10 font-medium text-ink sm:text-2xl">«{cfg.quote.text}»</p>
            <p className="mt-5 text-sm font-semibold text-brand">{cfg.quote.by}</p>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-ink px-8 py-8">
            <p className="font-display text-xl font-semibold text-sand">جاهز لترتيب {cfg.name}؟</p>
            <div className="flex flex-wrap gap-3">
              <Button to="/register" variant="gold">ابدأ مجاناً</Button>
              <Link to="/pricing" className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-5 py-3 text-sm font-semibold text-sand transition hover:bg-white/10">شاهد الأسعار</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
