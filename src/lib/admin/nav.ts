import {
  LayoutDashboard, Building2, Users, CreditCard, Store, LifeBuoy, Sparkles,
  Server, ShieldCheck, Database, Code2, ScrollText, type LucideIcon,
} from 'lucide-react';

export type AdminSection =
  | 'overview' | 'businesses' | 'users' | 'billing' | 'marketplace'
  | 'support' | 'ai' | 'system' | 'rbac' | 'database' | 'api' | 'audit';

export type AdminNavItem = {
  id: AdminSection;
  label: string;
  icon: LucideIcon;
  group: string;
  badge?: number;
};

export const ADMIN_NAV: AdminNavItem[] = [
  { id: 'overview', label: 'لوحة المنصة', icon: LayoutDashboard, group: 'نظرة عامة' },
  { id: 'businesses', label: 'المنشآت', icon: Building2, group: 'الوحدات' },
  { id: 'users', label: 'المستخدمون', icon: Users, group: 'الوحدات' },
  { id: 'billing', label: 'الفوترة', icon: CreditCard, group: 'الوحدات', badge: 3 },
  { id: 'marketplace', label: 'السوق', icon: Store, group: 'الوحدات' },
  { id: 'support', label: 'الدعم', icon: LifeBuoy, group: 'الوحدات', badge: 5 },
  { id: 'ai', label: 'الذكاء الاصطناعي', icon: Sparkles, group: 'الوحدات' },
  { id: 'system', label: 'النظام', icon: Server, group: 'الوحدات', badge: 2 },
  { id: 'rbac', label: 'الأدوار والصلاحيات', icon: ShieldCheck, group: 'المنصة' },
  { id: 'database', label: 'بنية قاعدة البيانات', icon: Database, group: 'المنصة' },
  { id: 'api', label: 'واجهات API', icon: Code2, group: 'المنصة' },
  { id: 'audit', label: 'سجل التدقيق', icon: ScrollText, group: 'المنصة' },
];

export const ADMIN_NAV_GROUPS = ['نظرة عامة', 'الوحدات', 'المنصة'];

export const PLATFORM_ALERTS = [
  { tone: 'red' as const, text: 'zatca-adapter: زمن الاستجابة تجاوز الحد', at: 'قبل ٤ دقائق' },
  { tone: 'amber' as const, text: '٥ محاولات دخول فاشلة من 45.148.10.9', at: 'قبل ١٤ دقيقة' },
  { tone: 'amber' as const, text: '٣ عمليات دفع فاشلة تحتاج متابعة', at: 'قبل ساعة' },
  { tone: 'cyan' as const, text: 'نُشر إصدار موجّه v3.4.1 بنجاح', at: 'أمس' },
];
