import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ArrowLeft, ShieldCheck, LayoutDashboard } from 'lucide-react';
import { Logo } from '../components/Layout';
import { Button } from '../components/ui';
import { MODULES } from '../lib/data';

export default function Login() {
  const nav = useNavigate();
  const [id, setId] = useState('');
  const [pw, setPw] = useState('');
  const [show, setShow] = useState(false);
  const [err, setErr] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const x: Record<string, string> = {};
    if (!id.trim()) x.id = 'اكتب رقم الجوال أو البريد';
    if (pw.length < 6) x.pw = 'كلمة المرور ٦ أحرف على الأقل';
    setErr(x);
    if (Object.keys(x).length === 0) setDone(true);
  };

  useEffect(() => {
    if (!done) return;
    const t = setTimeout(() => nav('/dashboard'), 1200);
    return () => clearTimeout(t);
  }, [done, nav]);

  return (
    <section className="grid min-h-screen lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
      <div className="flex items-center justify-center px-5 pt-28 pb-16">
        <div className="w-full max-w-md">
          <div className="lg:hidden"><Logo /></div>
          <h1 className="mt-8 text-3xl font-semibold text-ink">أهلاً بعودتك</h1>
          <p className="mt-2 text-sm leading-7 text-muted">ادخل إلى مركز قيادة منشأتك وتابع كل شيء من مكان واحد.</p>

          {done ? (
            <div className="mt-8 rounded-3xl border border-line bg-white p-8 text-center">
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-brand text-sand"><LayoutDashboard className="h-6 w-6" /></span>
              <h2 className="mt-5 text-xl font-semibold text-ink">جارٍ فتح مركز القيادة...</h2>
              <p className="mt-3 text-sm leading-8 text-muted">
                نجهّز لك نظرة اليوم، تنبيهات الذكاء الاصطناعي والإجراءات السريعة.
              </p>
              <div className="mt-6 grid gap-3">
                <Button to="/dashboard" variant="gold">ادخل إلى اللوحة <ArrowLeft className="h-4 w-4" /></Button>
                <Button onClick={() => setDone(false)} variant="outline">رجوع</Button>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} className="mt-8 grid gap-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-foreground/70">رقم الجوال أو البريد</label>
                <input
                  value={id} onChange={(e) => setId(e.target.value)} dir="ltr"
                  placeholder="05XXXXXXXX"
                  className={`w-full rounded-2xl border bg-white px-4 py-3.5 text-sm outline-none transition focus:border-accent ${err.id ? 'border-red-400' : 'border-line'}`}
                />
                {err.id && <p className="mt-1 text-xs text-red-500">{err.id}</p>}
              </div>
              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground/70">كلمة المرور</label>
                  <button type="button" className="text-xs font-semibold text-brand hover:text-accent">نسيت كلمة المرور؟</button>
                </div>
                <div className={`flex items-center rounded-2xl border bg-white px-4 transition focus-within:border-accent ${err.pw ? 'border-red-400' : 'border-line'}`}>
                  <input
                    type={show ? 'text' : 'password'} value={pw} onChange={(e) => setPw(e.target.value)} dir="ltr"
                    placeholder="••••••••"
                    className="w-full bg-transparent py-3.5 text-sm outline-none"
                  />
                  <button type="button" onClick={() => setShow(!show)} className="text-muted" aria-label="إظهار كلمة المرور">
                    {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {err.pw && <p className="mt-1 text-xs text-red-500">{err.pw}</p>}
              </div>
              <label className="flex cursor-pointer items-center gap-2 text-xs text-muted">
                <input type="checkbox" className="h-4 w-4 accent-[#0E4D3C]" defaultChecked /> ابقني مسجّلاً في هذا الجهاز
              </label>
              <Button type="submit" className="w-full">دخول إلى المنصة <ArrowLeft className="h-4 w-4" /></Button>
              <p className="text-center text-sm text-muted">
                ليس لديك حساب؟ <Link to="/register" className="font-semibold text-brand underline decoration-accent underline-offset-4">سجّل منشأتك مجاناً</Link>
              </p>
              <p className="flex items-center justify-center gap-1.5 text-[11px] text-muted">
                <ShieldCheck className="h-3.5 w-3.5 text-brand" /> اتصال مشفّر وبيانات مستضافة داخل المملكة
              </p>
            </form>
          )}
        </div>
      </div>

      <div className="relative hidden overflow-hidden bg-ink lg:block">
        <div className="arabesque absolute inset-0" />
        <div className="relative flex h-full flex-col justify-center px-14">
          <p className="font-display text-3xl leading-relaxed font-semibold text-sand">
            كل أعمالك.<br /><span className="text-accent">في مكان واحد.</span>
          </p>
          <p className="mt-4 max-w-sm text-sm leading-8 text-sand/60">
            المبيعات، المالية، المخزون، العملاء، العمليات والوثائق — مترابطة داخل نظام واحد.
          </p>
          <div className="mt-10 grid max-w-md grid-cols-2 gap-3">
            {MODULES.map((m) => (
              <div key={m.id} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                <m.icon className="h-4 w-4 text-accent-200" />
                <span className="text-sm text-sand/80">{m.ar}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
