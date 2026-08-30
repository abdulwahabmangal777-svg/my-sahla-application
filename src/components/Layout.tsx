import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, ArrowLeft } from 'lucide-react';
import { Button } from './ui';

const NAV = [
  { to: '/', label: 'الرئيسية' },
  { to: '/businesses', label: 'القطاعات' },
  { to: '/features', label: 'المزايا' },
  { to: '/pricing', label: 'الأسعار' },
  { to: '/marketplace', label: 'السوق' },
  { to: '/help', label: 'المساعدة' },
  { to: '/about', label: 'عن سَهلة' },
  { to: '/contact', label: 'تواصل' },
];

const SOLUTIONS = [
  { to: '/solutions/restaurants', label: 'المطاعم والمقاهي' },
  { to: '/solutions/retail', label: 'المحلات والتجزئة' },
  { to: '/solutions/transport', label: 'النقل والشاحنات' },
  { to: '/solutions/hotels', label: 'الفنادق والضيافة' },
];

export function Logo({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  return (
    <Link to="/" className="flex items-center gap-2.5">
      <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-brand">
        <span className="font-display text-lg font-bold text-accent-200">س</span>
        <span className="absolute -top-1 -left-1 h-2.5 w-2.5 rounded-full bg-accent" />
      </span>
      <span className="leading-none">
        <span className={`block font-display text-lg font-semibold ${tone === 'light' ? 'text-sand' : 'text-ink'}`}>سَهلة</span>
        <span className="block text-[10px] tracking-[0.32em] text-accent">SAHLA</span>
      </span>
    </Link>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [solOpen, setSolOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const loc = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menus on navigation. Adjusting state during render (rather than in an
  // effect) avoids a second render pass and the stale-open-menu flash.
  const [lastPath, setLastPath] = useState(loc.pathname);
  if (lastPath !== loc.pathname) {
    setLastPath(loc.pathname);
    setOpen(false);
    setSolOpen(false);
  }

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-sand/90 shadow-[0_1px_0_rgba(222,211,190,1)] backdrop-blur-xl' : 'bg-transparent'}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5">
        <Logo />

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.slice(0, 3).map((n) => <NavItem key={n.to} {...n} />)}
          <div className="relative" onMouseEnter={() => setSolOpen(true)} onMouseLeave={() => setSolOpen(false)}>
            <button className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-foreground/75 transition hover:text-brand">
              الحلول <ChevronDown className={`h-3.5 w-3.5 transition ${solOpen ? 'rotate-180' : ''}`} />
            </button>
            {solOpen && (
              <div className="absolute right-0 top-full w-60 pt-2">
                <div className="overflow-hidden rounded-2xl border border-line bg-white p-2 shadow-xl">
                  {SOLUTIONS.map((s) => (
                    <Link key={s.to} to={s.to} className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm text-foreground/80 transition hover:bg-sand hover:text-brand">
                      {s.label}
                      <ArrowLeft className="h-3.5 w-3.5 text-accent" />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
          {NAV.slice(3).map((n) => <NavItem key={n.to} {...n} />)}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Link to="/login" className="rounded-xl px-4 py-2.5 text-sm font-semibold text-brand transition hover:bg-brand/8">دخول</Link>
          <Button to="/register" className="!px-4 !py-2.5">ابدأ مجاناً</Button>
        </div>

        <button onClick={() => setOpen(!open)} className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-white/70 text-ink lg:hidden" aria-label="القائمة">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-line bg-sand px-5 pb-6 lg:hidden">
          <div className="grid gap-1 pt-3">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} className={({ isActive }) => `rounded-xl px-3 py-2.5 text-sm font-medium ${isActive ? 'bg-brand text-sand' : 'text-foreground/80'}`}>
                {n.label}
              </NavLink>
            ))}
            <div className="mt-2 rounded-xl border border-line p-2">
              <p className="px-2 pb-1 text-xs font-semibold text-muted">الحلول حسب القطاع</p>
              {SOLUTIONS.map((s) => (
                <Link key={s.to} to={s.to} className="block rounded-lg px-2 py-2 text-sm text-foreground/80">{s.label}</Link>
              ))}
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <Button to="/login" variant="outline">دخول</Button>
              <Button to="/register">ابدأ مجاناً</Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

function NavItem({ to, label }: { to: string; label: string }) {
  return (
    <NavLink
      to={to}
      end={to === '/'}
      className={({ isActive }) =>
        `relative rounded-lg px-3 py-2 text-sm font-medium transition ${isActive ? 'text-brand' : 'text-foreground/75 hover:text-brand'}`
      }
    >
      {({ isActive }) => (
        <>
          {label}
          {isActive && <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-accent" />}
        </>
      )}
    </NavLink>
  );
}

function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink pt-16 pb-8 text-sand">
      <div className="grain absolute inset-0 opacity-30" />
      <div className="relative mx-auto max-w-7xl px-5">
        <div className="grid gap-10 border-b border-white/10 pb-10 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <Logo tone="light" />
            <p className="mt-4 max-w-xs text-sm leading-7 text-sand/60">
              نظام تشغيل رقمي للأعمال السعودية. كل أعمالك. في مكان واحد.
            </p>
            <p className="mt-3 text-xs leading-6 text-sand/40" dir="rtl">ستاسې ټول کاروبار، په یوه ځای کې.</p>
            <p className="mt-1 text-xs text-sand/40" dir="ltr">Everything your business needs. In one place.</p>
          </div>
          <FooterCol title="المنصة" links={[['المزايا', '/features'], ['الأسعار', '/pricing'], ['القطاعات', '/businesses'], ['السوق', '/marketplace']]} />
          <FooterCol title="الحلول" links={SOLUTIONS.map((s) => [s.label, s.to] as [string, string])} />
          <FooterCol title="الشركة" links={[['عن سَهلة', '/about'], ['تواصل معنا', '/contact'], ['قاعدة المعرفة', '/help'], ['تسجيل منشأة', '/register']]} />
        </div>
        <div className="flex flex-col items-center justify-between gap-3 pt-6 text-xs text-sand/45 sm:flex-row">
          <p>© {new Date().getFullYear()} سَهلة SAHLA — جميع الحقوق محفوظة.</p>
          <p className="flex flex-wrap items-center justify-center gap-4">
            <span>صُنع في المملكة العربية السعودية</span>
            <span className="h-3 w-px bg-white/20" />
            <span>بيانات مستضافة محلياً</span>
            <span className="h-3 w-px bg-white/20" />
            <Link to="/admin" className="transition hover:text-accent-200">كونسول الإدارة</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <h4 className="text-sm font-semibold text-accent-200">{title}</h4>
      <ul className="mt-4 grid gap-2.5">
        {links.map(([label, to]) => (
          <li key={to}>
            <Link to={to} className="text-sm text-sand/65 transition hover:text-sand">{label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Layout() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
