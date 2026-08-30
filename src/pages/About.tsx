import { ArrowLeft, Target, Compass, HeartHandshake, Layers } from 'lucide-react';
import { PageHero, Button, Card, Reveal, SectionTitle } from '../components/ui';
import { STATS } from '../lib/data';

const VALUES = [
  { icon: Target, t: 'البساطة قبل كل شيء', d: 'إذا احتاجت الميزة إلى شرح طويل، فهي غير جاهزة. اسمنا وعد: سَهلة.' },
  { icon: Compass, t: 'مبنية للسوق السعودي', d: 'فواتير متوافقة، لغة عربية أولاً، وممارسات أعمال محلية حقيقية.' },
  { icon: HeartHandshake, t: 'مع صاحب العمل', d: 'نبني مع أصحاب المحلات والمطاعم والورش لا في غرفة مغلقة.' },
  { icon: Layers, t: 'نظام واحد لا عشرة', d: 'كل وحدة تتحدّث مع الأخرى، لأن عملك ليس مجزّأً.' },
];

const TIMELINE = [
  { y: 'المرحلة الأولى', t: 'MVP للقطاعات الأربعة', d: 'تجزئة، مطاعم، خدمات، نقل — مع الوحدات الثمانية الأساسية.' },
  { y: 'المرحلة الثانية', t: 'مدير الأعمال الذكي', d: 'ملخّص يومي، تنبؤات، وإجابات بالعربية عن أرقام منشأتك.' },
  { y: 'المرحلة الثالثة', t: 'سوق سَهلة', d: 'ربط المنشآت بالعملاء والموردين داخل المنصة نفسها.' },
  { y: 'المرحلة الرابعة', t: 'قطاعات جديدة', d: 'فنادق، عيادات، مقاولات، عقار، مصانع ومستودعات.' },
];

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="عن سَهلة"
        title="نبني نظام التشغيل الرقمي للأعمال السعودية"
        sub="اسم سَهلة يعني اليُسر والراحة وانعدام التعقيد. وهذا بالضبط ما نريد أن يشعر به صاحب العمل كل صباح."
      />

      <section className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2">
          <Reveal>
            <div className="overflow-hidden rounded-3xl border border-line">
              <img src="/images/riyadh.jpg" alt="الرياض" className="h-[380px] w-full object-cover" />
            </div>
          </Reveal>
          <div>
            <SectionTitle
              eyebrow="قصتنا"
              title="من عشرة تطبيقات متفرقة إلى مركز قيادة واحد"
            />
            <div className="mt-6 grid gap-4 text-base leading-9 text-muted">
              <p>
                بدأت سَهلة من ملاحظة بسيطة: أصحاب الأعمال في المملكة لا تنقصهم الهمّة، بل الوقت الذي يضيع في البحث عن رقم، أو رخصة، أو فاتورة قديمة.
              </p>
              <p>
                جمعنا المشاكل الخمس المتكررة في كل قطاع، وبنينا ثماني وحدات مترابطة تحوّل الفوضى إلى مركز قيادة واحد يفتحه المالك في دقيقة ويعرف كل شيء.
              </p>
              <p className="rounded-2xl border-r-4 border-accent bg-white/70 px-5 py-4 text-ink">
                لا أحفظ عملي في عشرة تطبيقات ومحادثات وملفات وأوراق ومكاتب؛ كل شيء في نظام واحد.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/register">انضم إلينا <ArrowLeft className="h-4 w-4" /></Button>
              <Button to="/contact" variant="outline">تواصل مع الفريق</Button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ink py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5">
          <SectionTitle tone="light" center eyebrow="مبادئنا" title="أربعة مبادئ نبني عليها كل ميزة" />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, i) => (
              <Reveal key={v.t} delay={i * 0.06}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-6">
                  <v.icon className="h-5 w-5 text-accent" />
                  <h3 className="mt-4 font-semibold text-sand">{v.t}</h3>
                  <p className="mt-2 text-sm leading-7 text-sand/60">{v.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 grid gap-4 rounded-3xl border border-white/10 p-8 sm:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label} className="text-center">
                <p className="font-display text-3xl font-bold text-accent-200">{s.value}</p>
                <p className="mt-1 text-xs text-sand/50">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-5">
          <SectionTitle center eyebrow="خارطة الطريق" title="إلى أين تتجه سَهلة" />
          <div className="mt-12 grid gap-4">
            {TIMELINE.map((t, i) => (
              <Reveal key={t.y} delay={i * 0.07}>
                <Card className="flex flex-wrap items-start gap-5">
                  <span className="rounded-xl bg-ink px-3 py-1.5 text-xs font-semibold text-accent-200">{t.y}</span>
                  <div className="flex-1">
                    <h3 className="font-semibold text-ink">{t.t}</h3>
                    <p className="mt-1.5 text-sm leading-7 text-muted">{t.d}</p>
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
