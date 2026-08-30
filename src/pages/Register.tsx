import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft, ArrowRight, Check, Phone, Mail, ShieldCheck, RefreshCw,
  Building2, MapPin, FileText, Sparkles, Loader2,
} from 'lucide-react';
import { Logo } from '../components/Layout';
import { Button } from '../components/ui';
import { SECTORS } from '../lib/data';
import { CITIES, CITY_DISTRICTS, MANAGE_OPTIONS, useOnboarding } from '../lib/store';

const STEPS = [
  { n: '١', t: 'التواصل', s: 'جوال أو بريد' },
  { n: '٢', t: 'التحقق', s: 'رمز OTP' },
  { n: '٣', t: 'نوع النشاط', s: 'قطاع عملك' },
  { n: '٤', t: 'بيانات المنشأة', s: 'السجل والعنوان' },
  { n: '٥', t: 'التجهيز', s: 'ماذا تريد أن تدير؟' },
];

const DEMO_OTP = '1234';

export default function Register() {
  const nav = useNavigate();
  const { data, patch } = useOnboarding();
  const [step, setStep] = useState(0);
  const [err, setErr] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const [finishing, setFinishing] = useState(false);

  const districts = CITY_DISTRICTS[data.city] ?? [];
  const sector = SECTORS.find((s) => s.slug === data.businessType);

  useEffect(() => {
    if (data.district && !districts.includes(data.district)) patch({ district: districts[0] ?? '' });
    if (!data.district && districts.length) patch({ district: districts[0] });
  }, [data.city]); // eslint-disable-line react-hooks/exhaustive-deps

  const validate = (): boolean => {
    const x: Record<string, string> = {};
    if (step === 0) {
      const v = data.contact.replace(/\s/g, '');
      if (data.method === 'phone' && !/^0?5\d{8}$/.test(v)) x.contact = 'رقم جوال سعودي غير صحيح (05XXXXXXXX)';
      if (data.method === 'email' && !/^\S+@\S+\.\S+$/.test(v)) x.contact = 'بريد إلكتروني غير صحيح';
    }
    if (step === 3) {
      if (!data.businessName.trim()) x.businessName = 'اكتب اسم المنشأة';
      if (!data.district) x.district = 'اختر الحي';
      if (!data.address.trim()) x.address = 'اكتب العنوان أو الشارع';
      if (!/^\d{10}$/.test(data.cr.replace(/\s/g, ''))) x.cr = 'رقم السجل التجاري ١٠ أرقام';
      if (data.vatRegistered && !/^\d{15}$/.test(data.vatNumber.replace(/\s/g, ''))) x.vatNumber = 'الرقم الضريبي ١٥ رقماً';
      if (!data.category) x.category = 'اختر تصنيف النشاط';
      if (!data.ownerName.trim()) x.ownerName = 'اكتب اسم المالك';
    }
    if (step === 4 && data.manage.length === 0) x.manage = 'اختر عنصراً واحداً على الأقل';
    setErr(x);
    return Object.keys(x).length === 0;
  };

  const next = () => {
    if (!validate()) return;
    if (step === 0) {
      setSending(true);
      setTimeout(() => { setSending(false); setStep(1); }, 700);
      return;
    }
    if (step === 4) {
      setFinishing(true);
      patch({ completed: true });
      setTimeout(() => nav('/dashboard'), 1500);
      return;
    }
    setStep(step + 1);
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-ink px-5 pt-28 pb-20">
      <div className="arabesque absolute inset-0 opacity-70" />
      <div className="absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-brand-300/15 blur-3xl" />

      <div className="relative mx-auto max-w-4xl">
        <div className="flex justify-center"><Logo tone="light" /></div>
        <h1 className="mt-6 text-center text-3xl font-semibold text-sand sm:text-4xl">سجّل منشأتك في سَهلة</h1>
        <p className="mt-3 text-center text-sm text-sand/60">مجانية للبداية · بدون بطاقة بنكية · جاهز خلال ٣ دقائق</p>

        {/* Stepper */}
        <div className="mt-10 grid grid-cols-5 gap-1.5">
          {STEPS.map((s, i) => (
            <div key={s.t} className="text-center">
              <div className={`mx-auto grid h-9 w-9 place-items-center rounded-full text-xs font-bold transition ${
                i < step ? 'bg-brand-300 text-ink' : i === step ? 'bg-accent text-ink' : 'bg-white/10 text-sand/40'
              }`}>
                {i < step ? <Check className="h-4 w-4" /> : s.n}
              </div>
              <p className={`mt-2 text-[11px] font-semibold ${i === step ? 'text-accent' : 'text-sand/45'}`}>{s.t}</p>
              <p className="hidden text-[10px] text-sand/30 sm:block">{s.s}</p>
              <div className={`mt-2 h-0.5 rounded-full ${i <= step ? 'bg-accent/70' : 'bg-white/10'}`} />
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-3xl border border-white/10 bg-sand p-6 sm:p-9">
          {finishing ? (
            <Finishing name={data.businessName} sector={sector?.name ?? ''} />
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.28 }}
              >
                {step === 0 && <StepContact data={data} patch={patch} err={err} />}
                {step === 1 && <StepOtp contact={data.contact} onVerified={() => { patch({ verified: true }); setStep(2); }} />}
                {step === 2 && <StepType value={data.businessType} onChange={(v) => patch({ businessType: v, category: '' })} />}
                {step === 3 && <StepInfo data={data} patch={patch} err={err} districts={districts} categories={sector?.examples ?? []} />}
                {step === 4 && <StepSetup data={data} patch={patch} err={err} />}
              </motion.div>
            </AnimatePresence>
          )}

          {!finishing && step !== 1 && (
            <div className="mt-8 flex items-center justify-between gap-3 border-t border-line pt-6">
              <button
                onClick={() => setStep(Math.max(0, step - 1))}
                disabled={step === 0}
                className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold text-muted transition disabled:opacity-40"
              >
                <ArrowRight className="h-4 w-4" /> السابق
              </button>
              <Button onClick={next}>
                {sending ? <><Loader2 className="h-4 w-4 animate-spin" /> جارٍ الإرسال</> : step === 4 ? <>إنشاء المنشأة <Sparkles className="h-4 w-4" /></> : <>التالي <ArrowLeft className="h-4 w-4" /></>}
              </Button>
            </div>
          )}
        </div>

        <p className="mt-6 text-center text-sm text-sand/60">
          لديك حساب بالفعل؟ <Link to="/login" className="font-semibold text-accent-200 underline underline-offset-4">تسجيل الدخول</Link>
        </p>
      </div>
    </section>
  );
}

/* ---------------- Step 1: contact ---------------- */

function StepContact({ data, patch, err }: { data: ReturnType<typeof useOnboarding>['data']; patch: (p: Record<string, unknown>) => void; err: Record<string, string> }) {
  return (
    <>
      <StepHead icon={Phone} title="كيف نتواصل معك؟" sub="سنرسل رمز تحقق لمرة واحدة للتأكد أن الحساب لك." />
      <div className="mt-7 grid grid-cols-2 gap-2 rounded-2xl bg-sand-2 p-1.5">
        {[
          { id: 'phone', label: 'رقم الجوال', icon: Phone },
          { id: 'email', label: 'البريد الإلكتروني', icon: Mail },
        ].map((m) => (
          <button
            key={m.id}
            onClick={() => patch({ method: m.id, contact: '' })}
            className={`flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold transition ${
              data.method === m.id ? 'bg-brand text-sand' : 'text-brand hover:bg-white/70'
            }`}
          >
            <m.icon className="h-4 w-4" /> {m.label}
          </button>
        ))}
      </div>
      <div className="mt-5">
        <label className="mb-1.5 block text-xs font-semibold text-foreground/70">
          {data.method === 'phone' ? 'رقم الجوال' : 'البريد الإلكتروني'}
        </label>
        <input
          dir="ltr"
          value={data.contact}
          onChange={(e) => patch({ contact: e.target.value })}
          placeholder={data.method === 'phone' ? '05XXXXXXXX' : 'you@business.sa'}
          className={`w-full rounded-2xl border bg-white px-4 py-3.5 text-sm outline-none transition focus:border-accent ${err.contact ? 'border-red-400' : 'border-line'}`}
        />
        {err.contact && <p className="mt-1 text-xs text-red-500">{err.contact}</p>}
      </div>
      <p className="mt-5 flex items-start gap-2 rounded-2xl bg-white/70 p-4 text-xs leading-6 text-muted">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
        لن نشارك رقمك مع أي جهة. يُستخدم فقط لتسجيل الدخول وتنبيهات المنشأة (انتهاء الوثائق، نفاد المخزون، تقرير اليوم).
      </p>
    </>
  );
}

/* ---------------- Step 2: OTP ---------------- */

function StepOtp({ contact, onVerified }: { contact: string; onVerified: () => void }) {
  const [code, setCode] = useState(['', '', '', '']);
  const [error, setError] = useState('');
  const [timer, setTimer] = useState(45);
  const [checking, setChecking] = useState(false);
  const refs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => { refs.current[0]?.focus(); }, []);
  useEffect(() => {
    if (timer <= 0) return;
    const id = setTimeout(() => setTimer((t) => t - 1), 1000);
    return () => clearTimeout(id);
  }, [timer]);

  const setDigit = (i: number, v: string) => {
    const d = v.replace(/\D/g, '').slice(-1);
    const nextCode = [...code];
    nextCode[i] = d;
    setCode(nextCode);
    setError('');
    if (d && i < 3) refs.current[i + 1]?.focus();
    if (nextCode.every(Boolean)) verify(nextCode.join(''));
  };

  const onKey = (i: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !code[i] && i > 0) refs.current[i - 1]?.focus();
  };

  const verify = (value: string) => {
    setChecking(true);
    setTimeout(() => {
      setChecking(false);
      if (value === DEMO_OTP) onVerified();
      else { setError('الرمز غير صحيح. رمز التجربة هو 1234'); setCode(['', '', '', '']); refs.current[0]?.focus(); }
    }, 600);
  };

  return (
    <>
      <StepHead icon={ShieldCheck} title="أدخل رمز التحقق" sub={<>أرسلنا رمزاً من ٤ أرقام إلى <span dir="ltr" className="font-semibold text-brand">{contact}</span></>} />
      <div className="mt-8 flex justify-center gap-3" dir="ltr">
        {code.map((d, i) => (
          <input
            key={i}
            ref={(el) => { refs.current[i] = el; }}
            value={d}
            inputMode="numeric"
            onChange={(e) => setDigit(i, e.target.value)}
            onKeyDown={(e) => onKey(i, e)}
            className={`h-16 w-14 rounded-2xl border bg-white text-center font-display text-2xl font-bold text-ink outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/15 ${
              error ? 'border-red-400' : d ? 'border-brand' : 'border-line'
            }`}
          />
        ))}
      </div>
      {checking && <p className="mt-4 flex items-center justify-center gap-2 text-sm text-muted"><Loader2 className="h-4 w-4 animate-spin" /> جارٍ التحقق...</p>}
      {error && <p className="mt-4 text-center text-sm text-red-500">{error}</p>}

      <div className="mt-6 flex flex-col items-center gap-3">
        <p className="rounded-xl bg-accent/15 px-3 py-1.5 text-xs font-semibold text-brand">رمز التجربة: 1234</p>
        <button
          onClick={() => { setTimer(45); setError(''); }}
          disabled={timer > 0}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand disabled:text-muted"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${timer > 0 ? '' : 'text-accent'}`} />
          {timer > 0 ? `إعادة الإرسال بعد ${timer.toLocaleString('ar-EG')} ثانية` : 'إعادة إرسال الرمز'}
        </button>
      </div>
    </>
  );
}

/* ---------------- Step 3: business type ---------------- */

function StepType({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <>
      <StepHead icon={Building2} title="ما نوع نشاطك؟" sub="نجهّز لك الشاشات والتقارير المناسبة لقطاعك تلقائياً." />
      <div className="mt-7 grid gap-2.5 sm:grid-cols-2">
        {SECTORS.map((s) => {
          const active = value === s.slug;
          return (
            <button
              key={s.slug}
              onClick={() => onChange(s.slug)}
              className={`flex items-start gap-3 rounded-2xl border p-4 text-right transition ${
                active ? 'border-accent bg-white shadow-[0_16px_36px_-24px_rgba(11,31,26,0.6)]' : 'border-line bg-white/55 hover:bg-white'
              }`}
            >
              <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${active ? 'bg-brand text-accent-200' : 'bg-sand-2 text-brand'}`}>
                <s.icon className="h-5 w-5" />
              </span>
              <span className="flex-1">
                <span className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-ink">{s.name}</span>
                  {s.group === 'next' && <span className="rounded-md bg-accent/15 px-1.5 py-0.5 text-[9px] font-semibold text-accent">تجريبي</span>}
                </span>
                <span className="mt-1 block text-[11px] leading-5 text-muted">{s.examples.slice(0, 4).join(' · ')}</span>
              </span>
              {active && <Check className="mt-1 h-4 w-4 shrink-0 text-accent" />}
            </button>
          );
        })}
      </div>
    </>
  );
}

/* ---------------- Step 4: business info ---------------- */

function StepInfo({
  data, patch, err, districts, categories,
}: {
  data: ReturnType<typeof useOnboarding>['data'];
  patch: (p: Record<string, unknown>) => void;
  err: Record<string, string>;
  districts: string[];
  categories: string[];
}) {
  return (
    <>
      <StepHead icon={FileText} title="بيانات المنشأة" sub="تظهر هذه البيانات على فواتيرك ومستنداتك الرسمية." />
      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <Input label="اسم المنشأة" value={data.businessName} onChange={(v) => patch({ businessName: v })} error={err.businessName} placeholder="مطعم نجد الأصيل" />
        <Input label="اسم المالك / المسؤول" value={data.ownerName} onChange={(v) => patch({ ownerName: v })} error={err.ownerName} placeholder="محمد العتيبي" />

        <Select label="المدينة" value={data.city} onChange={(v) => patch({ city: v, district: '' })} options={CITIES} />
        <Select label="الحي" value={data.district} onChange={(v) => patch({ district: v })} options={districts} error={err.district} placeholder="اختر الحي" />

        <div className="sm:col-span-2">
          <Input label="العنوان الوطني / الشارع" value={data.address} onChange={(v) => patch({ address: v })} error={err.address} placeholder="طريق الملك عبدالعزيز، مبنى ٢٤٤٥" icon={MapPin} />
        </div>

        <Input label="رقم السجل التجاري" value={data.cr} onChange={(v) => patch({ cr: v.replace(/\D/g, '').slice(0, 10) })} error={err.cr} placeholder="1010XXXXXX" dir="ltr" />

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-foreground/70">تصنيف النشاط</label>
          <div className="flex flex-wrap gap-1.5">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => patch({ category: c })}
                className={`rounded-xl px-3 py-2 text-xs font-semibold transition ${data.category === c ? 'bg-brand text-sand' : 'bg-sand-2 text-brand hover:bg-line'}`}
              >{c}</button>
            ))}
          </div>
          {err.category && <p className="mt-1 text-xs text-red-500">{err.category}</p>}
        </div>

        <div className="sm:col-span-2 rounded-2xl border border-line bg-white/70 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-ink">هل المنشأة مسجّلة في ضريبة القيمة المضافة؟</p>
              <p className="mt-1 text-xs text-muted">إذا كانت مسجّلة، ستصدر فواتيرك ضريبية متوافقة مع فاتورة (ZATCA) تلقائياً.</p>
            </div>
            <div className="flex gap-1.5 rounded-xl bg-sand-2 p-1">
              {[{ v: true, l: 'نعم' }, { v: false, l: 'لا' }].map((o) => (
                <button
                  key={o.l}
                  onClick={() => patch({ vatRegistered: o.v })}
                  className={`rounded-lg px-5 py-2 text-xs font-semibold transition ${data.vatRegistered === o.v ? 'bg-brand text-sand' : 'text-brand'}`}
                >{o.l}</button>
              ))}
            </div>
          </div>
          {data.vatRegistered && (
            <div className="mt-4">
              <Input
                label="الرقم الضريبي (١٥ رقماً)"
                value={data.vatNumber}
                onChange={(v) => patch({ vatNumber: v.replace(/\D/g, '').slice(0, 15) })}
                error={err.vatNumber}
                placeholder="3XXXXXXXXXXXXX3"
                dir="ltr"
              />
            </div>
          )}
        </div>
      </div>
    </>
  );
}

/* ---------------- Step 5: setup ---------------- */

function StepSetup({ data, patch, err }: { data: ReturnType<typeof useOnboarding>['data']; patch: (p: Record<string, unknown>) => void; err: Record<string, string> }) {
  const toggle = (id: string) => {
    const has = data.manage.includes(id);
    patch({ manage: has ? data.manage.filter((m) => m !== id) : [...data.manage, id] });
  };
  return (
    <>
      <StepHead icon={Sparkles} title="ماذا تريد أن تدير؟" sub="اختر ما يهمك الآن — نرتّب لوحتك حوله، ويمكنك تفعيل الباقي لاحقاً بضغطة." />
      <div className="mt-7 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {MANAGE_OPTIONS.map((o) => {
          const active = data.manage.includes(o.id);
          return (
            <button
              key={o.id}
              onClick={() => toggle(o.id)}
              className={`rounded-2xl border p-4 text-right transition ${active ? 'border-accent bg-brand text-sand' : 'border-line bg-white/55 text-ink hover:bg-white'}`}
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold">{o.ar}</span>
                <span className={`grid h-5 w-5 place-items-center rounded-md border ${active ? 'border-accent bg-accent text-ink' : 'border-line'}`}>
                  {active && <Check className="h-3 w-3" />}
                </span>
              </div>
              <p className={`mt-1.5 text-[11px] leading-5 ${active ? 'text-sand/65' : 'text-muted'}`}>{o.d}</p>
              <p className={`mt-2 text-[10px] tracking-wide ${active ? 'text-accent-200' : 'text-line'}`} dir="ltr">{o.en}</p>
            </button>
          );
        })}
      </div>
      {err.manage && <p className="mt-3 text-xs text-red-500">{err.manage}</p>}
      <p className="mt-6 rounded-2xl bg-white/70 p-4 text-xs leading-6 text-muted">
        اخترت <span className="font-semibold text-brand">{data.manage.length.toLocaleString('ar-EG')}</span> من ٦ عناصر —
        سنفتح لك مركز قيادة الأعمال مباشرة مع بيانات تجريبية تقدر تحذفها بضغطة واحدة.
      </p>
    </>
  );
}

/* ---------------- Finishing ---------------- */

function Finishing({ name, sector }: { name: string; sector: string }) {
  const lines = ['إنشاء ملف المنشأة', 'تهيئة الوحدات المختارة', 'تجهيز مركز القيادة', 'تشغيل مدير الأعمال الذكي'];
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((x) => Math.min(x + 1, lines.length)), 380);
    return () => clearInterval(id);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className="grid place-items-center py-12 text-center">
      <span className="grid h-16 w-16 place-items-center rounded-full bg-brand text-accent-200">
        <Loader2 className="h-7 w-7 animate-spin" />
      </span>
      <h2 className="mt-6 text-2xl font-semibold text-ink">جارٍ تجهيز «{name || 'منشأتك'}»</h2>
      <p className="mt-2 text-sm text-muted">{sector}</p>
      <div className="mt-6 grid gap-2 text-right">
        {lines.map((l, idx) => (
          <p key={l} className={`flex items-center gap-2 text-sm transition ${idx < i ? 'text-brand' : 'text-muted/50'}`}>
            {idx < i ? <Check className="h-4 w-4 text-accent" /> : <span className="h-4 w-4 rounded-full border border-line" />}
            {l}
          </p>
        ))}
      </div>
    </div>
  );
}

/* ---------------- shared bits ---------------- */

function StepHead({ icon: Icon, title, sub }: { icon: React.ElementType; title: string; sub: React.ReactNode }) {
  return (
    <div className="flex items-start gap-4">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-ink text-accent-200"><Icon className="h-5 w-5" /></span>
      <div>
        <h2 className="text-xl font-semibold text-ink sm:text-2xl">{title}</h2>
        <p className="mt-1.5 text-sm leading-7 text-muted">{sub}</p>
      </div>
    </div>
  );
}

function Input({
  label, value, onChange, error, placeholder, dir, icon: Icon,
}: { label: string; value: string; onChange: (v: string) => void; error?: string; placeholder?: string; dir?: 'ltr' | 'rtl'; icon?: React.ElementType }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold text-foreground/70">{label}</label>
      <div className={`flex items-center gap-2 rounded-2xl border bg-white px-4 transition focus-within:border-accent ${error ? 'border-red-400' : 'border-line'}`}>
        {Icon && <Icon className="h-4 w-4 shrink-0 text-muted" />}
        <input
          value={value} dir={dir} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
          className="w-full bg-transparent py-3.5 text-sm outline-none placeholder:text-muted/50"
        />
      </div>
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}

function Select({
  label, value, onChange, options, error, placeholder,
}: { label: string; value: string; onChange: (v: string) => void; options: string[]; error?: string; placeholder?: string }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold text-foreground/70">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full rounded-2xl border bg-white px-4 py-3.5 text-sm outline-none transition focus:border-accent ${error ? 'border-red-400' : 'border-line'}`}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}
