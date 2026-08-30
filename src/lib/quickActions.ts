import type { Activity, DashState } from './store';

export type ActionId = 'sale' | 'invoice' | 'product' | 'customer' | 'expense' | 'employee';

export type FieldDef = {
  key: string;
  label: string;
  type: 'text' | 'number' | 'select';
  options?: string[];
  placeholder?: string;
  required?: boolean;
};

export type ActionResult = {
  activity: Omit<Activity, 'id' | 'at'>;
  delta: Partial<Omit<DashState, 'activity'>>;
  toast: string;
};

export type ActionCfg = {
  title: string;
  sub: string;
  submit: string;
  fields: FieldDef[];
  build: (v: Record<string, string>) => ActionResult;
};

const num = (v: string) => Number(v.replace(/[^\d.]/g, '')) || 0;

export const ACTIONS: Record<ActionId, ActionCfg> = {
  sale: {
    title: 'بيع جديد', sub: 'سجّل عملية بيع ويتحدّث المخزون والمالية تلقائياً.', submit: 'تسجيل البيع',
    fields: [
      { key: 'amount', label: 'المبلغ (ر.س)', type: 'number', placeholder: '245', required: true },
      { key: 'customer', label: 'العميل', type: 'text', placeholder: 'عميل نقدي' },
      { key: 'channel', label: 'قناة البيع', type: 'select', options: ['كاشير ١', 'كاشير ٢', 'توصيل', 'تطبيق', 'طلب جملة'] },
      { key: 'pay', label: 'طريقة الدفع', type: 'select', options: ['شبكة', 'نقدي', 'تحويل', 'آجل'] },
    ],
    build: (v) => ({
      activity: { kind: 'sale', title: `بيع جديد · ${v.customer || 'عميل نقدي'}`, meta: `${v.channel} · ${v.pay}`, amount: num(v.amount) },
      delta: { sales: num(v.amount), orders: 1 },
      toast: 'تم تسجيل البيع وتحديث مبيعات اليوم',
    }),
  },
  invoice: {
    title: 'فاتورة جديدة', sub: 'فاتورة إلكترونية متوافقة مع فاتورة (ZATCA) مع رمز QR.', submit: 'إصدار الفاتورة',
    fields: [
      { key: 'client', label: 'اسم العميل / المنشأة', type: 'text', placeholder: 'مؤسسة الواحة', required: true },
      { key: 'amount', label: 'المبلغ قبل الضريبة (ر.س)', type: 'number', placeholder: '1200', required: true },
      { key: 'due', label: 'الاستحقاق', type: 'select', options: ['فوراً', 'بعد ٧ أيام', 'بعد ١٥ يوماً', 'بعد ٣٠ يوماً'] },
    ],
    build: (v) => ({
      activity: { kind: 'invoice', title: `فاتورة جديدة · ${v.client}`, meta: `الاستحقاق: ${v.due} · شاملة ٥٪`, amount: Math.round(num(v.amount) * 1.15) },
      delta: { invoices: 1 },
      toast: 'تم إصدار الفاتورة وإرسالها للعميل',
    }),
  },
  product: {
    title: 'إضافة منتج', sub: 'أضف صنفاً جديداً للمخزون مع حد إعادة الطلب.', submit: 'إضافة للمخزون',
    fields: [
      { key: 'name', label: 'اسم المنتج', type: 'text', placeholder: 'أرز بسمتي ٥كج', required: true },
      { key: 'price', label: 'سعر البيع (ر.س)', type: 'number', placeholder: '42', required: true },
      { key: 'qty', label: 'الكمية الافتتاحية', type: 'number', placeholder: '25' },
      { key: 'min', label: 'حد التنبيه', type: 'number', placeholder: '10' },
    ],
    build: (v) => ({
      activity: { kind: 'product', title: `صنف جديد · ${v.name}`, meta: `الكمية: ${v.qty || '0'} · السعر: ${v.price} ر.س` },
      delta: { products: 1 },
      toast: 'تمت إضافة المنتج للمخزون',
    }),
  },
  customer: {
    title: 'إضافة عميل', sub: 'ابنِ سجلاً كاملاً لكل عميل مع مشترياته ومتابعاته.', submit: 'حفظ العميل',
    fields: [
      { key: 'name', label: 'اسم العميل', type: 'text', placeholder: 'خالد الدوسري', required: true },
      { key: 'phone', label: 'رقم الجوال', type: 'text', placeholder: '05XXXXXXXX', required: true },
      { key: 'tag', label: 'التصنيف', type: 'select', options: ['جديد', 'متكرر', 'جملة', 'عقد'] },
    ],
    build: (v) => ({
      activity: { kind: 'customer', title: `عميل جديد · ${v.name}`, meta: `${v.phone} · ${v.tag}` },
      delta: { customers: 1 },
      toast: 'تمت إضافة العميل إلى سجلك',
    }),
  },
  expense: {
    title: 'تسجيل مصروف', sub: 'كل ريال يخرج يظهر في صافي اليوم فوراً.', submit: 'حفظ المصروف',
    fields: [
      { key: 'category', label: 'البند', type: 'select', options: ['مشتريات', 'إيجار', 'رواتب', 'كهرباء ومياه', 'صيانة', 'تسويق', 'أخرى'] },
      { key: 'amount', label: 'المبلغ (ر.س)', type: 'number', placeholder: '640', required: true },
      { key: 'note', label: 'ملاحظة', type: 'text', placeholder: 'فاتورة الشهر' },
    ],
    build: (v) => ({
      activity: { kind: 'expense', title: `مصروف · ${v.category}`, meta: v.note || 'بدون ملاحظة', amount: num(v.amount) },
      delta: { expenses: num(v.amount) },
      toast: 'تم تسجيل المصروف',
    }),
  },
  employee: {
    title: 'إضافة موظف', sub: 'أضف موظفاً مع دوره وصلاحياته داخل النظام.', submit: 'إضافة الموظف',
    fields: [
      { key: 'name', label: 'اسم الموظف', type: 'text', placeholder: 'فهد المطيري', required: true },
      { key: 'role', label: 'الدور', type: 'select', options: ['كاشير', 'محاسب', 'مدير فرع', 'مندوب توصيل', 'مساعد مخزن'] },
      { key: 'salary', label: 'الراتب (ر.س)', type: 'number', placeholder: '4500' },
    ],
    build: (v) => ({
      activity: { kind: 'employee', title: `موظف جديد · ${v.name}`, meta: `${v.role} · الراتب ${v.salary || '—'}` },
      delta: { employees: 1 },
      toast: 'تمت إضافة الموظف وإرسال دعوة له',
    }),
  },
};
