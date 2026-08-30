import { useState } from 'react';
import { Check, ArrowLeft, Smartphone, ShieldCheck, Globe, Zap, Cloud, Headphones } from 'lucide-react';
import { PageHero, Reveal, SectionTitle, Button, Card } from '../components/ui';
import { MODULES } from '../lib/data';

const EXTRAS = [
  { icon: Smartphone, t: 'يعمل على الجوال', d: 'تطبيق لـ iOS وAndroid وواجهة ويب تعمل على أي جهاز.' },
  { icon: ShieldCheck, t: 'فواتير متوافقة', d: 'متطلبات فاتورة الإلكترونية ورمز QR والأرشفة جاهزة.' },
  { icon: Globe, t: 'عربي وإنجليزي', d: 'واجهة ثنائية اللغة من اليمين لليسار بشكل طبيعي.' },
  { icon: Zap, t: 'عمل بدون إنترنت', d: 'نقطة البيع تستمر وتزامن عند عودة الشبكة.' },
  { icon: Cloud, t: 'بيانات محلية', d: 'استضافة داخل المملكة مع نسخ احتياطي يومي.' },
  { icon: Headphones, t: 'دعم بالعربية', d: 'فريق دعم يفهم طبيعة الأعمال المحلية.' },
];

export default function Features() {
  const [active, setActive] = useState(MODULES[0].id);
  const mod = MODULES.find((m) => m.id === active)!;

  return (
    <>
      <PageHero
        eyebrow="كل المزايا"
        title="ثماني وحدات تعمل كنظام تشغيل واحد"
        sub="لا تربط بين أدوات متفرقة بعد اليوم. كل ما يحتاجه عملك يومياً موجود ومترابط داخل سَهلة."
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5">
          <div className="grid gap-8 lg:grid-cols-[320px_minmax(0,1fr)]">
            <div className="grid h-max gap-1.5 rounded-2xl border border-line bg-white/60 p-2">
              {MODULES.map((m) => (
                <button
                  key={m.id}
                  onClick={() => setActive(m.id)}
                  className={`flex items-center gap-3 rounded-xl px-3 py-3 text-right transition ${
                    active === m.id ? 'bg-brand text-sand' : 'text-foreground/80 hover:bg-sand-2'
                  }`}
                >
                  <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${active === m.id ? 'bg-white/10 text-accent-200' : 'bg-sand-2 text-brand'}`}>
                    <m.icon className="h-4 w-4" />
                  </span>
                  <span className="flex-1">
                    <span className="block text-sm font-semibold">{m.ar}</span>
                    <span className={`block text-[10px] tracking-wide ${active === m.id ? 'text-sand/50' : 'text-muted'}`} dir="ltr">{m.en}</span>
                  </span>
                  <span className={`font-display text-[11px] ${active === m.id ? 'text-accent' : 'text-line'}`}>{m.num}</span>
                </button>
              ))}
            </div>

            <div className="rounded-3xl border border-line bg-white p-8 sm:p-10">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-ink text-accent-200">
                <mod.icon className="h-6 w-6" />
              </span>
              <h2 className="mt-6 text-3xl font-semibold text-ink">{mod.ar}</h2>
              <p className="mt-1 text-sm tracking-wide text-accent" dir="ltr">{mod.en}</p>
              <p className="mt-4 max-w-2xl text-base leading-8 text-muted">{mod.desc}</p>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {mod.points.map((p) => (
                  <div key={p} className="flex items-center gap-3 rounded-xl bg-sand px-4 py-3.5 text-sm text-foreground/85">
                    <Check className="h-4 w-4 shrink-0 text-accent" /> {p}
                  </div>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3 border-t border-line pt-6">
                <Button to="/register">جرّب هذه الوحدة <ArrowLeft className="h-4 w-4" /></Button>
                <Button to="/pricing" variant="outline">الباقات والأسعار</Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-sand-2 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5">
          <SectionTitle center eyebrow="ميزات أساسية" title="تفاصيل صغيرة تصنع الفرق في التشغيل اليومي" />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {EXTRAS.map((e, i) => (
              <Reveal key={e.t} delay={(i % 3) * 0.06}>
                <Card className="h-full">
                  <e.icon className="h-5 w-5 text-brand" />
                  <h3 className="mt-4 text-base font-semibold text-ink">{e.t}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted">{e.d}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
