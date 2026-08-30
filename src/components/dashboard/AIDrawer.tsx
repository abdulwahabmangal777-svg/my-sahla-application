import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { X, Sparkles, Send, Bot } from 'lucide-react';
import { money, type DashState } from '../../lib/store';

type Msg = { role: 'ai' | 'me'; text: string };

const SUGGESTIONS = [
  'كم ربحت اليوم؟',
  'ما الأصناف القريبة من النفاد؟',
  'من العملاء المتأخرون في الدفع؟',
  'ما المهم غداً؟',
];

function answer(q: string, s: DashState, name: string): string {
  const net = s.sales - s.expenses;
  if (/ربح|صافي|اليوم/.test(q))
    return `مبيعات ${name} اليوم ${money(s.sales)} من ${s.orders.toLocaleString('ar-EG')} طلب، والمصروفات ${money(s.expenses)}، فيكون الصافي ${money(net)}. متوسط قيمة الطلب ${money(Math.round(s.sales / Math.max(s.orders, 1)))} — أعلى من متوسط الأسبوع بـ ٪٩.`;
  if (/مخزون|نفاد|أصناف|ناقص/.test(q))
    return '٣ أصناف تحت حد الطلب: أرز بسمتي ٥كج (٤ من ١٢)، زيت زيتون ١ل (٦ من ١٥)، دجاج طازج (٩ من ٢٠). أقترح أمر شراء اليوم قبل ذروة الخميس.';
  if (/ديون|متأخر|تحصيل|فاتورة/.test(q))
    return 'لديك فاتورتان متأخرتان بقيمة ٥٬٨٢٠ ر.س: شركة المدار (٦ أيام) ومؤسسة نماء (١٢ يوماً). أرسل تذكير واتساب بضغطة من وحدة المالية.';
  if (/غد|مهم|خطة|أفعل/.test(q))
    return 'أهم ٣ أمور لغد: ١) تجديد رخصة البلدية (بقي ١٤ يوماً)، ٢) إرسال أمر شراء للمورد، ٣) تحصيل فاتورة شركة المدار. جهّزت لك المهام في وحدة العمليات.';
  if (/موظف|حضور|فريق/.test(q))
    return `لديك ${s.employees.toLocaleString('ar-EG')} موظفين؛ ٣ حاضرون الآن، واحد متأخر (ماجد) وواحد في إجازة. متوسط التأخير هذا الأسبوع ١٤ دقيقة.`;
  return `حلّلت بيانات ${name}: المبيعات ${money(s.sales)}، المصروفات ${money(s.expenses)}، الصافي ${money(net)}. اسألني عن المخزون، التحصيل، الموظفين أو خطة الغد.`;
}

export default function AIDrawer({ onClose, state, businessName }: { onClose: () => void; state: DashState; businessName: string }) {
  const [msgs, setMsgs] = useState<Msg[]>([
    { role: 'ai', text: `صباح الخير في ${businessName}. جاهز أجاوب عن أرقام منشأتك مباشرة — اسألني بالعربي.` },
  ]);
  const [q, setQ] = useState('');
  const [typing, setTyping] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => { boxRef.current?.scrollTo({ top: boxRef.current.scrollHeight, behavior: 'smooth' }); }, [msgs, typing]);

  const ask = (text: string) => {
    if (!text.trim()) return;
    setMsgs((m) => [...m, { role: 'me', text }]);
    setQ('');
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMsgs((m) => [...m, { role: 'ai', text: answer(text, state, businessName) }]);
    }, 750);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[70] bg-ink/60 backdrop-blur-sm"
    >
      <motion.aside
        initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }}
        transition={{ type: 'spring', damping: 26, stiffness: 220 }}
        onClick={(e) => e.stopPropagation()}
        className="absolute inset-y-0 left-0 flex w-full max-w-md flex-col bg-ink"
      >
        <div className="arabesque absolute inset-0 opacity-50" />
        <div className="relative flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent text-ink"><Sparkles className="h-5 w-5" /></span>
            <div>
              <p className="font-display text-sm font-semibold text-sand">مدير الأعمال الذكي</p>
              <p className="text-[10px] text-sand/50">يقرأ بياناتك اللحظية</p>
            </div>
          </div>
          <button onClick={onClose} className="grid h-9 w-9 place-items-center rounded-xl text-sand/60 hover:bg-white/10" aria-label="إغلاق">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div ref={boxRef} className="relative flex-1 space-y-3 overflow-y-auto px-5 py-5">
          {msgs.map((m, i) => (
            <div key={i} className={`flex gap-2 ${m.role === 'me' ? 'justify-start flex-row-reverse' : ''}`}>
              {m.role === 'ai' && <span className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-white/10 text-accent"><Bot className="h-3.5 w-3.5" /></span>}
              <p className={`max-w-[85%] rounded-2xl px-4 py-3 text-[13px] leading-7 ${
                m.role === 'ai' ? 'bg-white/8 text-sand/85' : 'bg-accent text-ink'
              }`}>{m.text}</p>
            </div>
          ))}
          {typing && (
            <div className="flex gap-2">
              <span className="mt-1 grid h-7 w-7 place-items-center rounded-lg bg-white/10 text-accent"><Bot className="h-3.5 w-3.5" /></span>
              <span className="flex items-center gap-1 rounded-2xl bg-white/8 px-4 py-4">
                {[0, 1, 2].map((d) => (
                  <span key={d} className="h-1.5 w-1.5 animate-bounce rounded-full bg-accent" style={{ animationDelay: `${d * 0.12}s` }} />
                ))}
              </span>
            </div>
          )}
        </div>

        <div className="relative border-t border-white/10 px-5 py-4">
          <div className="mb-3 flex flex-wrap gap-1.5">
            {SUGGESTIONS.map((s) => (
              <button key={s} onClick={() => ask(s)} className="rounded-lg border border-white/15 px-2.5 py-1.5 text-[11px] text-sand/70 transition hover:border-accent hover:text-accent">
                {s}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-4 py-2.5">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') ask(q); }}
              placeholder="اكتب سؤالك..."
              className="w-full bg-transparent text-[13px] text-sand outline-none placeholder:text-sand/35"
            />
            <button onClick={() => ask(q)} className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-accent text-ink" aria-label="إرسال">
              <Send className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </motion.aside>
    </motion.div>
  );
}
