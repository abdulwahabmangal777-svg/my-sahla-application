import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, ArrowUpLeft, Boxes, CheckCircle2, FileWarning, Sparkles, TrendingUp } from 'lucide-react';

const BARS = [42, 58, 35, 70, 52, 88, 64];
const DAYS = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];

function useCounter(target: number, duration = 1400) {
  const [n, setN] = useState(0);
  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min((t - start) / duration, 1);
      setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);
  return n;
}

export default function CommandCenter() {
  const sales = useCounter(18450);
  const orders = useCounter(126);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotateX: 8 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="glow-ring relative rounded-3xl border border-white/10 bg-ink-2/80 p-4 backdrop-blur-xl sm:p-5"
    >
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-accent" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <p className="mr-3 text-xs font-medium text-sand/60">مركز قيادة الأعمال</p>
        </div>
        <p className="text-[11px] text-sand/40">مطعم نجد الأصيل · فرع الملقا</p>
      </div>

      <div className="grid gap-3 pt-4 sm:grid-cols-3">
        <div className="rounded-2xl bg-white/5 p-4">
          <p className="text-[11px] text-sand/50">مبيعات اليوم</p>
          <p className="mt-1 font-display text-2xl font-semibold text-sand">{sales.toLocaleString('ar-EG')} <span className="text-sm text-accent">ر.س</span></p>
          <p className="mt-1 flex items-center gap-1 text-[11px] text-brand-300"><TrendingUp className="h-3 w-3" /> ٪١٢+ عن الأمس</p>
        </div>
        <div className="rounded-2xl bg-white/5 p-4">
          <p className="text-[11px] text-sand/50">الطلبات</p>
          <p className="mt-1 font-display text-2xl font-semibold text-sand">{orders}</p>
          <p className="mt-1 text-[11px] text-sand/40">٨ قيد التحضير · ٣ توصيل</p>
        </div>
        <div className="rounded-2xl bg-accent/12 p-4 ring-1 ring-accent/30">
          <p className="flex items-center gap-1 text-[11px] text-accent-200"><FileWarning className="h-3 w-3" /> وثيقة تنتهي</p>
          <p className="mt-1 font-display text-lg font-semibold text-sand">رخصة البلدية</p>
          <p className="mt-1 text-[11px] text-accent-200">بعد ١٤ يوماً</p>
        </div>
      </div>

      <div className="mt-3 grid gap-3 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <div className="rounded-2xl bg-white/5 p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-sand/70">المبيعات خلال الأسبوع</p>
            <span className="rounded-md bg-white/10 px-2 py-0.5 text-[10px] text-sand/60">ر.س ألف</span>
          </div>
          <div className="mt-4 flex h-28 items-end justify-between gap-2">
            {BARS.map((h, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{ delay: 0.6 + i * 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className={`w-full rounded-t-md ${i === 5 ? 'bg-accent' : 'bg-brand-300/60'}`}
              />
            ))}
          </div>
          <div className="mt-2 flex justify-between text-[9px] text-sand/35">
            {DAYS.map((d) => <span key={d}>{d}</span>)}
          </div>
        </div>

        <div className="rounded-2xl bg-white/5 p-4">
          <p className="flex items-center gap-1.5 text-xs font-medium text-accent-200"><Sparkles className="h-3.5 w-3.5" /> مدير الأعمال الذكي</p>
          <ul className="mt-3 grid gap-2.5">
            {[
              { icon: AlertTriangle, t: '٣ أصناف قريبة من النفاد', c: 'text-accent-200' },
              { icon: Boxes, t: 'أعد طلب مورّد اللحوم اليوم', c: 'text-sand/70' },
              { icon: CheckCircle2, t: 'تحصيل ٤ فواتير متأخرة', c: 'text-sand/70' },
            ].map((r, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 + i * 0.18 }}
                className="flex items-start gap-2 rounded-xl bg-ink/40 p-2.5"
              >
                <r.icon className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${r.c}`} />
                <span className="text-[11px] leading-5 text-sand/75">{r.t}</span>
              </motion.li>
            ))}
          </ul>
          <button className="mt-3 flex w-full items-center justify-center gap-1 rounded-xl border border-white/15 py-2 text-[11px] text-sand/70 transition hover:bg-white/10">
            عرض خطة اليوم <ArrowUpLeft className="h-3 w-3" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
