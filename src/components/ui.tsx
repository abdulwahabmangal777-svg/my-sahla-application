import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function Eyebrow({ children, tone = 'dark' }: { children: ReactNode; tone?: 'dark' | 'light' }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium tracking-wide ${
        tone === 'dark'
          ? 'border-line bg-white/60 text-brand'
          : 'border-white/20 bg-white/10 text-accent-200'
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
      {children}
    </span>
  );
}

type BtnProps = {
  children: ReactNode;
  to?: string;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'ghost' | 'outline' | 'gold';
  className?: string;
  type?: 'button' | 'submit';
};

const styles: Record<string, string> = {
  primary: 'bg-brand text-sand hover:bg-brand-600 shadow-[0_14px_30px_-14px_rgba(14,77,60,0.8)]',
  gold: 'bg-accent text-ink hover:bg-accent-200 shadow-[0_14px_30px_-14px_rgba(200,137,46,0.9)]',
  outline: 'border border-brand/25 text-brand hover:bg-brand hover:text-sand',
  ghost: 'border border-white/25 text-sand hover:bg-white/10',
};

export function Button({ children, to, href, onClick, variant = 'primary', className = '', type = 'button' }: BtnProps) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-200 active:scale-[0.98] ${styles[variant]} ${className}`;
  if (to) return <Link to={to} className={cls}>{children}</Link>;
  if (href) return <a href={href} className={cls}>{children}</a>;
  return <button type={type} onClick={onClick} className={cls}>{children}</button>;
}

export function SectionTitle({
  eyebrow, title, sub, tone = 'dark', center = false,
}: { eyebrow?: string; title: ReactNode; sub?: ReactNode; tone?: 'dark' | 'light'; center?: boolean }) {
  return (
    <div className={`${center ? 'mx-auto text-center' : ''} max-w-2xl`}>
      {eyebrow && <div className="mb-4"><Eyebrow tone={tone}>{eyebrow}</Eyebrow></div>}
      <h2 className={`text-3xl leading-[1.25] font-semibold sm:text-4xl ${tone === 'light' ? 'text-sand' : 'text-ink'}`}>{title}</h2>
      {sub && <p className={`mt-4 text-base leading-8 ${tone === 'light' ? 'text-sand/70' : 'text-muted'}`}>{sub}</p>}
    </div>
  );
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl border border-line bg-white/70 p-6 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:bg-white ${className}`}>
      {children}
    </div>
  );
}

export function PageHero({
  eyebrow, title, sub, children,
}: { eyebrow: string; title: ReactNode; sub?: ReactNode; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-ink pt-32 pb-16 sm:pt-40 sm:pb-20">
      <div className="arabesque absolute inset-0 opacity-70" />
      <div className="absolute -top-24 left-1/3 h-72 w-72 rounded-full bg-brand-300/20 blur-3xl" />
      <div className="relative mx-auto max-w-6xl px-5">
        <Eyebrow tone="light">{eyebrow}</Eyebrow>
        <h1 className="mt-5 max-w-3xl text-4xl leading-[1.2] font-semibold text-sand sm:text-5xl">{title}</h1>
        {sub && <p className="mt-5 max-w-2xl text-base leading-8 text-sand/70 sm:text-lg">{sub}</p>}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
