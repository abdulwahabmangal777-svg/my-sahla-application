import { useCallback, useEffect, useState } from 'react';

export type Onboarding = {
  method: 'phone' | 'email';
  contact: string;
  verified: boolean;
  businessType: string;
  businessName: string;
  city: string;
  district: string;
  address: string;
  cr: string;
  vatRegistered: boolean;
  vatNumber: string;
  category: string;
  manage: string[];
  ownerName: string;
  completed: boolean;
};

export const EMPTY_ONBOARDING: Onboarding = {
  method: 'phone',
  contact: '',
  verified: false,
  businessType: 'restaurants',
  businessName: '',
  city: 'الرياض',
  district: '',
  address: '',
  cr: '',
  vatRegistered: true,
  vatNumber: '',
  category: '',
  manage: ['sales', 'invoices', 'customers'],
  ownerName: '',
  completed: false,
};

export type Activity = {
  id: string;
  kind: 'sale' | 'expense' | 'invoice' | 'product' | 'customer' | 'employee';
  title: string;
  meta: string;
  amount?: number;
  at: number;
};

export type DashState = {
  sales: number;
  orders: number;
  expenses: number;
  products: number;
  customers: number;
  employees: number;
  invoices: number;
  activity: Activity[];
};

export const BASE_DASH: DashState = {
  sales: 8450,
  orders: 127,
  expenses: 2140,
  products: 312,
  customers: 486,
  employees: 9,
  invoices: 118,
  activity: [
    { id: 'a1', kind: 'sale', title: 'طلب #١٢٧ · كاشير ١', meta: 'قبل ٤ دقائق', amount: 245, at: Date.now() - 240000 },
    { id: 'a2', kind: 'invoice', title: 'فاتورة INV-٠١١٨ · مؤسسة الواحة', meta: 'قبل ٢٢ دقيقة', amount: 1320, at: Date.now() - 1320000 },
    { id: 'a3', kind: 'expense', title: 'مصروف · فاتورة كهرباء', meta: 'قبل ساعة', amount: 640, at: Date.now() - 3600000 },
    { id: 'a4', kind: 'customer', title: 'عميل جديد · خالد الدوسري', meta: 'قبل ساعتين', at: Date.now() - 7200000 },
    { id: 'a5', kind: 'product', title: 'إضافة صنف · علبة تمر فاخر', meta: 'اليوم ٩:١٥ص', at: Date.now() - 14400000 },
  ],
};

const OKEY = 'sahla.onboarding';
const DKEY = 'sahla.dashboard';

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return { ...fallback, ...JSON.parse(raw) } as T;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* ignore */ }
}

export function useOnboarding() {
  const [data, setData] = useState<Onboarding>(() => read(OKEY, EMPTY_ONBOARDING));
  useEffect(() => { write(OKEY, data); }, [data]);
  const patch = useCallback((p: Partial<Onboarding>) => setData((d) => ({ ...d, ...p })), []);
  const reset = useCallback(() => setData(EMPTY_ONBOARDING), []);
  return { data, patch, reset };
}

export function useDashboard() {
  const [state, setState] = useState<DashState>(() => read(DKEY, BASE_DASH));
  useEffect(() => { write(DKEY, state); }, [state]);
  const push = useCallback((a: Omit<Activity, 'id' | 'at'>, delta: Partial<Omit<DashState, 'activity'>>) => {
    setState((s) => ({
      ...s,
      ...Object.fromEntries(Object.entries(delta).map(([k, v]) => [k, (s[k as keyof DashState] as number) + (v as number)])),
      activity: [{ ...a, id: Math.random().toString(36).slice(2), at: Date.now() }, ...s.activity].slice(0, 12),
    }));
  }, []);
  const reset = useCallback(() => setState(BASE_DASH), []);
  return { state, push, reset };
}

export const ar = (n: number) => n.toLocaleString('ar-EG');
export const money = (n: number) => `${n.toLocaleString('ar-EG')} ر.س`;

export const MANAGE_OPTIONS = [
  { id: 'sales', ar: 'المبيعات', en: 'Sales', d: 'نقطة بيع وطلبات يومية' },
  { id: 'inventory', ar: 'المخزون', en: 'Inventory', d: 'أصناف، كميات وموردون' },
  { id: 'employees', ar: 'الموظفون', en: 'Employees', d: 'حضور، مهام ورواتب' },
  { id: 'expenses', ar: 'المصروفات', en: 'Expenses', d: 'إيجار، فواتير ومشتريات' },
  { id: 'customers', ar: 'العملاء', en: 'Customers', d: 'سجل العميل والمتابعات' },
  { id: 'invoices', ar: 'الفواتير', en: 'Invoices', d: 'فواتير متوافقة مع ZATCA' },
] as const;

export const CITY_DISTRICTS: Record<string, string[]> = {
  'الرياض': ['الملقا', 'العليا', 'النرجس', 'الياسمين', 'السليمانية', 'الروضة'],
  'جدة': ['الروضة', 'الشاطئ', 'السلامة', 'الحمراء', 'النعيم'],
  'الدمام': ['الشاطئ', 'الفيصلية', 'النزهة', 'الراكة'],
  'مكة': ['العزيزية', 'الشوقية', 'النسيم', 'الرصيفة'],
  'المدينة': ['قربان', 'العوالي', 'الخالدية'],
  'الخبر': ['الجسر', 'الراكة', 'العقربية', 'الحزام الذهبي'],
  'بريدة': ['الصفراء', 'الريان', 'الإسكان'],
  'أبها': ['المنهل', 'النماص', 'الورود'],
  'تبوك': ['الورود', 'الروضة', 'السلام'],
  'الجبيل': ['الفنار', 'الدفي', 'الحويلات'],
  'أخرى': ['المركز', 'الشمال', 'الجنوب'],
};

export const CITIES = Object.keys(CITY_DISTRICTS);
