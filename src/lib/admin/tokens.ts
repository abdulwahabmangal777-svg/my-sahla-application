/** Shared admin-console design tokens and formatters (no components here,
 *  so component files stay Fast-Refresh friendly). */

export type AdmTone = 'cyan' | 'green' | 'amber' | 'violet' | 'red' | 'muted';

export const TONE_TEXT: Record<AdmTone, string> = {
  cyan: 'text-adm-cyan',
  green: 'text-adm-green',
  amber: 'text-adm-amber',
  violet: 'text-adm-violet',
  red: 'text-adm-red',
  muted: 'text-adm-muted',
};

export const TONE_CHIP: Record<AdmTone, string> = {
  cyan: 'bg-adm-cyan/12 text-adm-cyan border-adm-cyan/25',
  green: 'bg-adm-green/12 text-adm-green border-adm-green/25',
  amber: 'bg-adm-amber/12 text-adm-amber border-adm-amber/25',
  violet: 'bg-adm-violet/12 text-adm-violet border-adm-violet/25',
  red: 'bg-adm-red/12 text-adm-red border-adm-red/25',
  muted: 'bg-white/5 text-adm-muted border-adm-line',
};

export const TONE_BAR: Record<AdmTone, string> = {
  cyan: 'bg-adm-cyan',
  green: 'bg-adm-green',
  amber: 'bg-adm-amber',
  violet: 'bg-adm-violet',
  red: 'bg-adm-red',
  muted: 'bg-adm-muted',
};

export const arn = (n: number) => n.toLocaleString('ar-EG');
export const sar = (n: number) => `${n.toLocaleString('ar-EG')} ر.س`;
export const compact = (n: number) =>
  n >= 1_000_000 ? `${(n / 1_000_000).toFixed(1)}م` : n >= 1000 ? `${(n / 1000).toFixed(1)}ك` : `${n}`;
