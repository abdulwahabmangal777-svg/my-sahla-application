import { useState } from 'react';
import { Mail, Phone, MapPin, MessageCircle, Check, ArrowLeft } from 'lucide-react';
import { PageHero, Button, Card } from '../components/ui';

const SUBJECTS = ['طلب عرض تقديمي', 'استفسار عن الأسعار', 'دعم فني', 'شراكة أو تكامل', 'أخرى'];

export default function Contact() {
  const [form, setForm] = useState({ name: '', business: '', phone: '', email: '', subject: SUBJECTS[0], msg: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const set = (k: string, v: string) => setForm({ ...form, [k]: v });

  const submit = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = 'الرجاء كتابة الاسم';
    if (!/^0?5\d{8}$/.test(form.phone.replace(/\s/g, ''))) e.phone = 'رقم جوال سعودي غير صحيح';
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'بريد إلكتروني غير صحيح';
    if (form.msg.trim().length < 10) e.msg = 'اكتب رسالة من ١٠ أحرف على الأقل';
    setErrors(e);
    if (Object.keys(e).length === 0) setSent(true);
  };

  return (
    <>
      <PageHero
        eyebrow="تواصل معنا"
        title="فريق سَهلة جاهز يساعدك"
        sub="اطلب عرضاً تقديمياً لقطاعك، أو اسأل عن الباقات، أو أخبرنا بما ينقص نظامك الحالي."
      />

      <section className="grain py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
          <div className="grid h-max gap-4">
            {[
              { icon: Phone, t: 'اتصل بنا', v: '٨٠٠ ٥٥٠ ١٢٢٣', s: 'الأحد - الخميس · ٩ص - ٦م' },
              { icon: MessageCircle, t: 'واتساب الأعمال', v: '٥٥٠ ١٢٢ ٣٤٤', s: 'رد خلال ساعتين في العادة' },
              { icon: Mail, t: 'البريد', v: 'hello@sahla.sa', s: 'للمبيعات والشراكات' },
              { icon: MapPin, t: 'المقر', v: 'الرياض · حي الملقا', s: 'المملكة العربية السعودية' },
            ].map((c) => (
              <Card key={c.t}>
                <div className="flex items-start gap-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-sand-2 text-brand"><c.icon className="h-4 w-4" /></span>
                  <div>
                    <p className="text-sm font-semibold text-ink">{c.t}</p>
                    <p className="mt-1 font-display text-base text-brand" dir="ltr">{c.v}</p>
                    <p className="mt-1 text-xs text-muted">{c.s}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="rounded-3xl border border-line bg-white p-7 sm:p-10">
            {sent ? (
              <div className="grid place-items-center py-16 text-center">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-brand text-sand"><Check className="h-6 w-6" /></span>
                <h3 className="mt-5 text-2xl font-semibold text-ink">وصلتنا رسالتك</h3>
                <p className="mt-3 max-w-sm text-sm leading-8 text-muted">
                  شكراً {form.name}، سيتواصل معك فريقنا خلال يوم عمل واحد على الرقم {form.phone}.
                </p>
                <div className="mt-7 flex gap-3">
                  <Button to="/register" variant="gold">ابدأ مجاناً <ArrowLeft className="h-4 w-4" /></Button>
                  <Button onClick={() => { setSent(false); setForm({ ...form, msg: '' }); }} variant="outline">إرسال رسالة أخرى</Button>
                </div>
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-semibold text-ink">أرسل لنا طلبك</h2>
                <p className="mt-2 text-sm text-muted">كل الحقول مطلوبة ما عدا البريد الإلكتروني.</p>
                <div className="mt-7 grid gap-4 sm:grid-cols-2">
                  <Field label="الاسم" value={form.name} onChange={(v) => set('name', v)} error={errors.name} placeholder="محمد العتيبي" />
                  <Field label="اسم المنشأة" value={form.business} onChange={(v) => set('business', v)} placeholder="مطعم نجد" />
                  <Field label="رقم الجوال" value={form.phone} onChange={(v) => set('phone', v)} error={errors.phone} placeholder="05XXXXXXXX" dir="ltr" />
                  <Field label="البريد الإلكتروني (اختياري)" value={form.email} onChange={(v) => set('email', v)} error={errors.email} placeholder="you@business.sa" dir="ltr" />
                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-xs font-semibold text-foreground/70">موضوع الرسالة</label>
                    <div className="flex flex-wrap gap-2">
                      {SUBJECTS.map((s) => (
                        <button
                          key={s}
                          onClick={() => set('subject', s)}
                          className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${form.subject === s ? 'bg-brand text-sand' : 'bg-sand-2 text-brand hover:bg-line'}`}
                        >{s}</button>
                      ))}
                    </div>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-xs font-semibold text-foreground/70">رسالتك</label>
                    <textarea
                      rows={5}
                      value={form.msg}
                      onChange={(e) => set('msg', e.target.value)}
                      placeholder="أخبرنا عن نوع عملك وعدد فروعك وما تحتاجه..."
                      className={`w-full rounded-2xl border bg-sand/60 px-4 py-3 text-sm leading-7 text-foreground outline-none transition focus:border-accent ${errors.msg ? 'border-red-400' : 'border-line'}`}
                    />
                    {errors.msg && <p className="mt-1 text-xs text-red-500">{errors.msg}</p>}
                  </div>
                </div>
                <Button onClick={submit} className="mt-7 w-full sm:w-auto">إرسال الطلب <ArrowLeft className="h-4 w-4" /></Button>
              </>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

function Field({
  label, value, onChange, error, placeholder, dir,
}: { label: string; value: string; onChange: (v: string) => void; error?: string; placeholder?: string; dir?: 'ltr' | 'rtl' }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold text-foreground/70">{label}</label>
      <input
        value={value}
        dir={dir}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`w-full rounded-2xl border bg-sand/60 px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-muted/60 focus:border-accent ${error ? 'border-red-400' : 'border-line'}`}
      />
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}
