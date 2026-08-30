import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Search, Bell, Sparkles, ChevronDown, Check, Plus, Building2,
  LogOut, Settings, LifeBuoy, User, Menu, AlertTriangle, PackageX, TrendingUp, FileText,
} from 'lucide-react';

export type Branch = { id: string; name: string; city: string };

export type SearchItem = { label: string; hint: string; go: string };

const NOTIFICATIONS = [
  { icon: AlertTriangle, tone: 'text-accent', title: 'رخصة البلدية تنتهي بعد ١٤ يوماً', time: 'قبل ٥ دقائق' },
  { icon: PackageX, tone: 'text-red-500', title: '٣ أصناف تحت حد الطلب', time: 'قبل ٢٢ دقيقة' },
  { icon: FileText, tone: 'text-brand', title: 'فاتورة شركة المدار متأخرة ٦ أيام', time: 'قبل ساعة' },
  { icon: TrendingUp, tone: 'text-brand-300', title: 'مبيعات الخميس أعلى بـ ٪٢٢ من المتوسط', time: 'اليوم ٨:٣٠ص' },
];

/**
 * Calls `cb` when a pointer-down lands outside the returned ref.
 * The callback is held in a ref so the document listener is bound once
 * instead of being torn down and re-added on every render.
 */
function useOutside(cb: () => void) {
  const ref = useRef<HTMLDivElement>(null);
  const cbRef = useRef(cb);

  useEffect(() => { cbRef.current = cb; }, [cb]);

  useEffect(() => {
    const h = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) cbRef.current();
    };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);

  return ref;
}

export default function DashHeader({
  branches, activeBranch, onBranch, owner, searchItems, onSearchGo, onOpenAI, onMenu,
}: {
  branches: Branch[];
  activeBranch: Branch;
  onBranch: (b: Branch) => void;
  owner: string;
  searchItems: SearchItem[];
  onSearchGo: (go: string) => void;
  onOpenAI: () => void;
  onMenu: () => void;
}) {
  const nav = useNavigate();
  const [open, setOpen] = useState<'branch' | 'notif' | 'user' | null>(null);
  const [q, setQ] = useState('');
  const [focus, setFocus] = useState(false);
  const ref = useOutside(() => setOpen(null));
  const searchRef = useOutside(() => setFocus(false));
  const inputRef = useRef<HTMLInputElement>(null);

  const results = q ? searchItems.filter((s) => s.label.includes(q) || s.hint.includes(q)).slice(0, 6) : [];

  // ⌘K / Ctrl+K focuses search; Escape closes every popover.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
        setFocus(true);
      }
      if (e.key === 'Escape') { setOpen(null); setFocus(false); inputRef.current?.blur(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-sand/90 backdrop-blur-xl">
      <div className="flex items-center gap-3 px-4 py-3 sm:px-6">
        <button onClick={onMenu} className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-line bg-white text-ink lg:hidden" aria-label="القائمة">
          <Menu className="h-4 w-4" />
        </button>

        {/* business switcher */}
        <div className="relative shrink-0" ref={open === 'branch' ? ref : undefined}>
          <button
            onClick={() => setOpen(open === 'branch' ? null : 'branch')}
            className="flex items-center gap-2.5 rounded-2xl border border-line bg-white px-3 py-2 transition hover:border-accent"
          >
            <span className="grid h-8 w-8 place-items-center rounded-xl bg-brand text-xs font-bold text-accent-200">
              {activeBranch.name.slice(0, 2)}
            </span>
            <span className="hidden text-right leading-tight sm:block">
              <span className="block max-w-[150px] truncate text-[13px] font-semibold text-ink">{activeBranch.name}</span>
              <span className="block text-[10px] text-muted">{activeBranch.city}</span>
            </span>
            <ChevronDown className={`h-3.5 w-3.5 text-muted transition ${open === 'branch' ? 'rotate-180' : ''}`} />
          </button>
          <AnimatePresence>
            {open === 'branch' && (
              <Dropdown className="right-0 w-64">
                <p className="px-3 pb-2 text-[10px] font-semibold tracking-wide text-muted">منشآتي وفروعي</p>
                {branches.map((b) => (
                  <button
                    key={b.id}
                    onClick={() => { onBranch(b); setOpen(null); }}
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-right transition hover:bg-sand"
                  >
                    <span className="grid h-8 w-8 place-items-center rounded-lg bg-sand-2 text-[11px] font-bold text-brand">{b.name.slice(0, 2)}</span>
                    <span className="flex-1">
                      <span className="block text-[13px] font-semibold text-ink">{b.name}</span>
                      <span className="block text-[10px] text-muted">{b.city}</span>
                    </span>
                    {b.id === activeBranch.id && <Check className="h-4 w-4 text-accent" />}
                  </button>
                ))}
                <button className="mt-1 flex w-full items-center gap-2 rounded-xl border border-dashed border-line px-3 py-2.5 text-[13px] font-semibold text-brand transition hover:bg-sand">
                  <Plus className="h-3.5 w-3.5" /> إضافة فرع جديد
                </button>
              </Dropdown>
            )}
          </AnimatePresence>
        </div>

        {/* search */}
        <div className="relative flex-1" ref={searchRef}>
          <div className={`flex items-center gap-2 rounded-2xl border bg-white px-3.5 py-2.5 transition ${focus ? 'border-accent' : 'border-line'}`}>
            <Search className="h-4 w-4 shrink-0 text-muted" />
            <input
              ref={inputRef}
              value={q}
              onFocus={() => setFocus(true)}
              onChange={(e) => setQ(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && results.length) {
                  onSearchGo(results[0].go);
                  setQ(''); setFocus(false); inputRef.current?.blur();
                }
              }}
              aria-label="بحث"
              placeholder="ابحث عن فاتورة، عميل، منتج أو إجراء..."
              className="w-full bg-transparent text-[13px] outline-none placeholder:text-muted/60"
            />
            <kbd className="hidden rounded-md bg-sand-2 px-1.5 py-0.5 text-[10px] text-muted sm:block">⌘K</kbd>
          </div>
          <AnimatePresence>
            {focus && q && (
              <motion.div
                initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
                className="absolute inset-x-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-line bg-white p-2 shadow-xl"
              >
                {results.length === 0 ? (
                  <p className="px-3 py-4 text-center text-xs text-muted">لا توجد نتائج لـ «{q}»</p>
                ) : results.map((r) => (
                  <button
                    key={r.label + r.go}
                    onClick={() => { onSearchGo(r.go); setQ(''); setFocus(false); }}
                    className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-right transition hover:bg-sand"
                  >
                    <span className="text-[13px] font-medium text-ink">{r.label}</span>
                    <span className="text-[10px] text-muted">{r.hint}</span>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* notifications */}
        <div className="relative shrink-0" ref={open === 'notif' ? ref : undefined}>
          <button
            onClick={() => setOpen(open === 'notif' ? null : 'notif')}
            className="relative grid h-10 w-10 place-items-center rounded-xl border border-line bg-white text-ink transition hover:border-accent"
            aria-label="التنبيهات"
          >
            <Bell className="h-4 w-4" />
            <span className="absolute -top-1 -left-1 grid h-4 w-4 place-items-center rounded-full bg-accent text-[9px] font-bold text-ink">٤</span>
          </button>
          <AnimatePresence>
            {open === 'notif' && (
              <Dropdown className="right-0 w-72 sm:w-80">
                <p className="px-3 pb-2 text-[10px] font-semibold tracking-wide text-muted">التنبيهات</p>
                {NOTIFICATIONS.map((n) => (
                  <div key={n.title} className="flex items-start gap-3 rounded-xl px-3 py-2.5 transition hover:bg-sand">
                    <n.icon className={`mt-0.5 h-4 w-4 shrink-0 ${n.tone}`} />
                    <div>
                      <p className="text-[12.5px] leading-6 text-ink">{n.title}</p>
                      <p className="text-[10px] text-muted">{n.time}</p>
                    </div>
                  </div>
                ))}
                <button className="mt-1 w-full rounded-xl bg-sand py-2 text-[12px] font-semibold text-brand">تعليم الكل كمقروء</button>
              </Dropdown>
            )}
          </AnimatePresence>
        </div>

        {/* AI */}
        <button
          onClick={onOpenAI}
          className="group flex h-10 shrink-0 items-center gap-2 rounded-xl bg-ink px-3 text-sand transition hover:bg-brand"
        >
          <Sparkles className="h-4 w-4 text-accent transition group-hover:rotate-12" />
          <span className="hidden text-[13px] font-semibold sm:block">اسأل سَهلة</span>
        </button>

        {/* profile */}
        <div className="relative shrink-0" ref={open === 'user' ? ref : undefined}>
          <button
            onClick={() => setOpen(open === 'user' ? null : 'user')}
            className="grid h-10 w-10 place-items-center rounded-xl bg-brand text-sm font-bold text-accent-200 transition hover:bg-brand-600"
            aria-label="حسابي"
          >
            {owner.slice(0, 1) || 'م'}
          </button>
          <AnimatePresence>
            {open === 'user' && (
              <Dropdown className="right-0 w-60">
                <div className="flex items-center gap-3 rounded-xl bg-sand px-3 py-3">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand text-sm font-bold text-accent-200">{owner.slice(0, 1) || 'م'}</span>
                  <div>
                    <p className="text-[13px] font-semibold text-ink">{owner || 'مالك المنشأة'}</p>
                    <p className="text-[10px] text-accent">باقة النمو · مالك</p>
                  </div>
                </div>
                {[
                  { icon: User, l: 'الملف الشخصي', go: () => onSearchGo('business') },
                  { icon: Building2, l: 'إعدادات المنشأة', go: () => onSearchGo('business') },
                  { icon: Settings, l: 'الاشتراك والفوترة', go: () => nav('/pricing') },
                  { icon: LifeBuoy, l: 'مركز المساعدة', go: () => nav('/help') },
                ].map((i) => (
                  <button key={i.l} onClick={() => { i.go(); setOpen(null); }} className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-right text-[13px] text-foreground/80 transition hover:bg-sand">
                    <i.icon className="h-4 w-4 text-muted" /> {i.l}
                  </button>
                ))}
                <button onClick={() => nav('/')} className="mt-1 flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-right text-[13px] font-semibold text-red-500 transition hover:bg-red-50">
                  <LogOut className="h-4 w-4" /> تسجيل الخروج
                </button>
              </Dropdown>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}

function Dropdown({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -8, scale: 0.97 }}
      transition={{ duration: 0.15 }}
      className={`absolute top-full z-50 mt-2 rounded-2xl border border-line bg-white p-2 shadow-xl ${className}`}
    >
      {children}
    </motion.div>
  );
}
