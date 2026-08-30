import { useMemo, useState } from 'react';
import { Search, ChevronDown, BookOpen, MessageCircle, Rocket, ArrowLeft } from 'lucide-react';
import { PageHero, Button, Card } from '../components/ui';
import { FAQS } from '../lib/data';

const CATS = ['الكل', ...Array.from(new Set(FAQS.map((f) => f.cat)))];

const GUIDES = [
  { icon: Rocket, t: 'دليل البداية السريعة', d: 'من التسجيل إلى أول فاتورة خلال ٣ دقائق.', n: '٦ مقالات' },
  { icon: BookOpen, t: 'إعداد المخزون والمنتجات', d: 'الباركود، الوحدات، الموردين والجرد.', n: '٩ مقالات' },
  { icon: MessageCircle, t: 'الفوترة والامتثال', d: 'فاتورة الإلكترونية، الضريبة والإقرارات.', n: '٧ مقالات' },
];

export default function Help() {
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('الكل');
  const [open, setOpen] = useState<string | null>(FAQS[0].q);

  const list = useMemo(
    () => FAQS.filter((f) => (cat === 'الكل' || f.cat === cat) && (!q || f.q.includes(q) || f.a.includes(q))),
    [q, cat],
  );

  return (
    <>
      <PageHero
        eyebrow="قاعدة المعرفة"
        title="كيف نساعدك اليوم؟"
        sub="أدلة مختصرة وإجابات مباشرة لأكثر ما يسأل عنه أصحاب الأعمال."
      >
        <div className="flex max-w-xl items-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-4 py-3">
          <Search className="h-4 w-4 text-accent" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="ابحث: فاتورة، مخزون، تنبيه، فروع..."
            className="w-full bg-transparent text-sm text-sand placeholder:text-sand/40 focus:outline-none"
          />
        </div>
      </PageHero>

      <section className="grain py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5">
          <div className="grid gap-4 sm:grid-cols-3">
            {GUIDES.map((g) => (
              <Card key={g.t}>
                <g.icon className="h-5 w-5 text-brand" />
                <h3 className="mt-4 font-semibold text-ink">{g.t}</h3>
                <p className="mt-2 text-sm leading-7 text-muted">{g.d}</p>
                <p className="mt-4 text-xs font-semibold text-accent">{g.n}</p>
              </Card>
            ))}
          </div>

          <div className="mt-14 grid gap-8 lg:grid-cols-[220px_minmax(0,1fr)]">
            <div className="grid h-max gap-1.5">
              {CATS.map((c) => (
                <button
                  key={c}
                  onClick={() => setCat(c)}
                  className={`rounded-xl px-4 py-2.5 text-right text-sm font-semibold transition ${cat === c ? 'bg-brand text-sand' : 'bg-white/60 text-foreground/75 hover:bg-white'}`}
                >{c}</button>
              ))}
            </div>

            <div className="grid gap-3">
              {list.length === 0 && (
                <div className="rounded-2xl border border-dashed border-line bg-white/50 py-16 text-center">
                  <p className="font-semibold text-ink">لا توجد نتيجة لـ «{q}»</p>
                  <p className="mt-1 text-sm text-muted">تواصل معنا وسنجيبك مباشرة.</p>
                  <Button to="/contact" variant="outline" className="mt-5">اسأل فريق الدعم</Button>
                </div>
              )}
              {list.map((f) => {
                const isOpen = open === f.q;
                return (
                  <div key={f.q} className={`overflow-hidden rounded-2xl border bg-white transition ${isOpen ? 'border-accent' : 'border-line'}`}>
                    <button
                      onClick={() => setOpen(isOpen ? null : f.q)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-right"
                    >
                      <span className="text-sm font-semibold text-ink">{f.q}</span>
                      <ChevronDown className={`h-4 w-4 shrink-0 text-accent transition ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {isOpen && (
                      <div className="border-t border-line px-5 py-4">
                        <p className="text-sm leading-8 text-muted">{f.a}</p>
                        <span className="mt-3 inline-block rounded-lg bg-sand-2 px-2 py-1 text-[11px] text-brand">{f.cat}</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-5 rounded-3xl bg-ink px-8 py-8">
            <div>
              <p className="font-display text-xl font-semibold text-sand">مازال لديك سؤال؟</p>
              <p className="mt-1 text-sm text-sand/70">فريق الدعم يجيب بالعربية من الأحد إلى الخميس.</p>
            </div>
            <Button to="/contact" variant="gold">تواصل مع الدعم <ArrowLeft className="h-4 w-4" /></Button>
          </div>
        </div>
      </section>
    </>
  );
}
