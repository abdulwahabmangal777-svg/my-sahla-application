import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Search, Bell, X, Menu, LogOut, ChevronDown, ExternalLink, Terminal,
} from 'lucide-react';
import { AdmChip, StatusDot } from './kit';
import { PLATFORM_ROLES } from '../../lib/admin/rbac';
import {
  ADMIN_NAV, ADMIN_NAV_GROUPS as GROUPS, PLATFORM_ALERTS as ALERTS,
  type AdminSection,
} from '../../lib/admin/nav';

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

export default function AdminShell({
  section, onSection, role, onRole, children,
}: {
  section: AdminSection;
  onSection: (s: AdminSection) => void;
  role: string;
  onRole: (r: string) => void;
  children: ReactNode;
}) {
  const [navOpen, setNavOpen] = useState(false);
  const [menu, setMenu] = useState<'alerts' | 'role' | null>(null);
  const ref = useOutside(() => setMenu(null));
  const active = PLATFORM_ROLES.find((r) => r.id === role) ?? PLATFORM_ROLES[0];

  return (
    <div className="min-h-screen bg-adm-bg text-adm-text">
      <div className="flex">
        {/* Sidebar */}
        <aside className={`fixed inset-y-0 right-0 z-50 w-64 shrink-0 overflow-y-auto border-l border-adm-line bg-adm-panel px-3 py-4 transition-transform lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${navOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-lg border border-adm-cyan/30 bg-adm-cyan/10">
                <Terminal className="h-4 w-4 text-adm-cyan" />
              </span>
              <span className="leading-none">
                <span className="block font-display text-[15px] font-semibold text-adm-text">سَهلة</span>
                <span className="adm-mono block text-[9px] tracking-[0.22em] text-adm-cyan">ADMIN CONSOLE</span>
              </span>
            </div>
            <button onClick={() => setNavOpen(false)} className="grid h-8 w-8 place-items-center rounded-lg text-adm-muted lg:hidden" aria-label="إغلاق">
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-4 rounded-lg border border-adm-line bg-adm-bg/60 px-3 py-2.5">
            <p className="text-[9.5px] tracking-wide text-adm-muted">تعمل الآن كـ</p>
            <p className="adm-mono mt-0.5 text-[12px] font-semibold text-adm-cyan" dir="ltr">{active.name}</p>
          </div>

          <nav className="mt-5 grid gap-4">
            {GROUPS.map((g) => (
              <div key={g}>
                <p className="px-2 pb-1.5 text-[9px] font-semibold tracking-[0.18em] text-adm-muted/60">{g}</p>
                <div className="grid gap-0.5">
                  {ADMIN_NAV.filter((n) => n.group === g).map((n) => {
                    const on = section === n.id;
                    return (
                      <button
                        key={n.id}
                        onClick={() => { onSection(n.id); setNavOpen(false); }}
                        className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-right text-[12.5px] transition ${
                          on ? 'bg-adm-cyan/12 font-semibold text-adm-cyan' : 'text-adm-muted hover:bg-white/5 hover:text-adm-text'
                        }`}
                      >
                        <n.icon className="h-4 w-4 shrink-0" />
                        <span className="flex-1 truncate">{n.label}</span>
                        {!!n.badge && (
                          <span className="adm-mono rounded bg-adm-red/20 px-1 text-[9px] font-bold text-adm-red">
                            {n.badge.toLocaleString('ar-EG')}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>

          <Link
            to="/dashboard"
            className="mt-6 flex items-center justify-between rounded-lg border border-adm-line px-3 py-2.5 text-[11.5px] text-adm-muted transition hover:border-adm-cyan/40 hover:text-adm-text"
          >
            لوحة المنشأة (منفصلة)
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        </aside>

        {navOpen && <div className="fixed inset-0 z-40 bg-black/60 lg:hidden" onClick={() => setNavOpen(false)} />}

        <div className="min-w-0 flex-1">
          {/* Header */}
          <header className="sticky top-0 z-40 border-b border-adm-line bg-adm-bg/90 backdrop-blur-xl">
            <div className="flex items-center gap-3 px-4 py-3 sm:px-6">
              <button onClick={() => setNavOpen(true)} className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-adm-line text-adm-muted lg:hidden" aria-label="القائمة">
                <Menu className="h-4 w-4" />
              </button>

              <div className="hidden items-center gap-2 rounded-lg border border-adm-line bg-adm-panel px-3 py-2 sm:flex">
                <StatusDot tone="green" pulse />
                <span className="adm-mono text-[10.5px] text-adm-muted">PRODUCTION · KSA-CENTRAL-1</span>
              </div>

              <div className="flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-adm-line bg-adm-panel px-3 py-2">
                <Search className="h-3.5 w-3.5 shrink-0 text-adm-muted" />
                <input
                  aria-label="بحث في المنصة"
                  placeholder="ابحث عن منشأة، مستخدم، تذكرة أو معرّف..."
                  className="w-full bg-transparent text-[12.5px] text-adm-text outline-none placeholder:text-adm-muted/60"
                />
              </div>

              {/* Alerts */}
              <div className="relative shrink-0" ref={menu === 'alerts' ? ref : undefined}>
                <button
                  onClick={() => setMenu(menu === 'alerts' ? null : 'alerts')}
                  className="relative grid h-9 w-9 place-items-center rounded-lg border border-adm-line text-adm-muted transition hover:text-adm-text"
                  aria-label="تنبيهات المنصة"
                >
                  <Bell className="h-4 w-4" />
                  <span className="absolute -top-1 -left-1 grid h-4 w-4 place-items-center rounded-full bg-adm-red text-[9px] font-bold text-adm-bg">٤</span>
                </button>
                <AnimatePresence>
                  {menu === 'alerts' && (
                    <Drop className="w-72">
                      <p className="px-2 pb-2 text-[9.5px] font-semibold tracking-wide text-adm-muted">تنبيهات المنصة</p>
                      {ALERTS.map((a) => (
                        <div key={a.text} className="flex items-start gap-2.5 rounded-lg px-2 py-2 transition hover:bg-white/5">
                          <span className="mt-1.5"><StatusDot tone={a.tone} /></span>
                          <div className="min-w-0">
                            <p className="text-[11.5px] leading-5 text-adm-text">{a.text}</p>
                            <p className="adm-mono text-[9.5px] text-adm-muted">{a.at}</p>
                          </div>
                        </div>
                      ))}
                    </Drop>
                  )}
                </AnimatePresence>
              </div>

              {/* Role switcher — drives the RBAC gating live */}
              <div className="relative shrink-0" ref={menu === 'role' ? ref : undefined}>
                <button
                  onClick={() => setMenu(menu === 'role' ? null : 'role')}
                  className="flex items-center gap-2 rounded-lg border border-adm-line bg-adm-panel px-2.5 py-2 transition hover:border-adm-cyan/40"
                >
                  <span className="grid h-6 w-6 place-items-center rounded bg-adm-cyan/15 text-[10px] font-bold text-adm-cyan">
                    {active.ar.slice(0, 1)}
                  </span>
                  <span className="hidden text-right leading-tight sm:block">
                    <span className="block text-[11.5px] font-semibold text-adm-text">{active.ar}</span>
                    <span className="adm-mono block text-[9px] text-adm-muted" dir="ltr">{active.name}</span>
                  </span>
                  <ChevronDown className={`h-3 w-3 text-adm-muted transition ${menu === 'role' ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {menu === 'role' && (
                    <Drop className="w-64">
                      <p className="px-2 pb-2 text-[9.5px] font-semibold tracking-wide text-adm-muted">
                        تبديل الدور — يطبّق RBAC فوراً
                      </p>
                      {PLATFORM_ROLES.map((r) => (
                        <button
                          key={r.id}
                          onClick={() => { onRole(r.id); setMenu(null); }}
                          className={`flex w-full items-center justify-between gap-2 rounded-lg px-2 py-2 text-right transition hover:bg-white/5 ${
                            r.id === role ? 'bg-adm-cyan/10' : ''
                          }`}
                        >
                          <span className="min-w-0">
                            <span className="block text-[11.5px] font-semibold text-adm-text">{r.ar}</span>
                            <span className="adm-mono block truncate text-[9px] text-adm-muted" dir="ltr">{r.name}</span>
                          </span>
                          <AdmChip tone={r.id === role ? 'cyan' : 'muted'}>{r.users.toLocaleString('ar-EG')}</AdmChip>
                        </button>
                      ))}
                      <Link to="/" className="mt-1 flex items-center gap-2 rounded-lg px-2 py-2 text-[11.5px] text-adm-red transition hover:bg-adm-red/10">
                        <LogOut className="h-3.5 w-3.5" /> خروج من الكونسول
                      </Link>
                    </Drop>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </header>

          <main className="adm-grid min-h-[calc(100vh-57px)]">
            <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">{children}</div>
          </main>
        </div>
      </div>
    </div>
  );
}

function Drop({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -6, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -6, scale: 0.98 }}
      transition={{ duration: 0.14 }}
      className={`absolute top-full left-0 z-50 mt-2 rounded-xl border border-adm-line bg-adm-panel-2 p-2 shadow-2xl ${className}`}
    >
      {children}
    </motion.div>
  );
}
