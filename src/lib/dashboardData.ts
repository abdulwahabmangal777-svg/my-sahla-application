export type Order = { id: string; customer: string; channel: string; total: number; status: 'مكتمل' | 'قيد التحضير' | 'توصيل' | 'ملغي'; time: string };

export const ORDERS: Order[] = [
  { id: '#١٢٧', customer: 'عميل نقدي', channel: 'كاشير ١', total: 245, status: 'مكتمل', time: '١٢:٤٢م' },
  { id: '#١٢٦', customer: 'خالد الدوسري', channel: 'توصيل', total: 180, status: 'توصيل', time: '١٢:٢١م' },
  { id: '#١٢٥', customer: 'مؤسسة الواحة', channel: 'طلب جملة', total: 1320, status: 'مكتمل', time: '١١:٥٤ص' },
  { id: '#١٢٤', customer: 'عميل نقدي', channel: 'كاشير ٢', total: 96, status: 'مكتمل', time: '١١:٣٠ص' },
  { id: '#١٢٣', customer: 'نورة الشمري', channel: 'تطبيق', total: 310, status: 'قيد التحضير', time: '١١:٠٢ص' },
  { id: '#١٢٢', customer: 'عميل نقدي', channel: 'كاشير ١', total: 74, status: 'ملغي', time: '١٠:٤٥ص' },
];

export type Product = { name: string; sku: string; qty: number; min: number; price: number };

export const PRODUCTS: Product[] = [
  { name: 'أرز بسمتي ٥كج', sku: 'RC-005', qty: 4, min: 12, price: 42 },
  { name: 'زيت زيتون ١ل', sku: 'OL-101', qty: 6, min: 15, price: 38 },
  { name: 'دجاج طازج كج', sku: 'CH-220', qty: 9, min: 20, price: 21 },
  { name: 'علبة تمر فاخر', sku: 'DT-330', qty: 64, min: 20, price: 85 },
  { name: 'ماء ٥٠٠مل كرتون', sku: 'WT-010', qty: 120, min: 40, price: 12 },
];

export type Invoice = { no: string; client: string; total: number; status: 'مدفوعة' | 'متأخرة' | 'مستحقة'; due: string };

export const INVOICES: Invoice[] = [
  { no: 'INV-٠١١٨', client: 'مؤسسة الواحة', total: 1320, status: 'مدفوعة', due: 'اليوم' },
  { no: 'INV-٠١١٧', client: 'شركة المدار للمقاولات', total: 4850, status: 'متأخرة', due: 'متأخرة ٦ أيام' },
  { no: 'INV-٠١١٦', client: 'مطاعم الروشن', total: 2100, status: 'مستحقة', due: 'بعد ٣ أيام' },
  { no: 'INV-٠١١٥', client: 'خالد الدوسري', total: 640, status: 'مدفوعة', due: 'مكتملة' },
  { no: 'INV-٠١١٤', client: 'مؤسسة نماء', total: 970, status: 'متأخرة', due: 'متأخرة ١٢ يوماً' },
];

export type Customer = { name: string; phone: string; orders: number; spent: number; debt: number; tag: string };

export const CUSTOMERS: Customer[] = [
  { name: 'مؤسسة الواحة', phone: '0553311220', orders: 42, spent: 38400, debt: 0, tag: 'جملة' },
  { name: 'خالد الدوسري', phone: '0501122334', orders: 18, spent: 5240, debt: 320, tag: 'متكرر' },
  { name: 'نورة الشمري', phone: '0555667788', orders: 11, spent: 2980, debt: 0, tag: 'تطبيق' },
  { name: 'شركة المدار', phone: '0138877665', orders: 7, spent: 21600, debt: 4850, tag: 'عقد' },
  { name: 'سعد القحطاني', phone: '0544332211', orders: 5, spent: 1180, debt: 0, tag: 'جديد' },
];

export type Employee = { name: string; role: string; status: 'حاضر' | 'إجازة' | 'متأخر'; shift: string };

export const EMPLOYEES: Employee[] = [
  { name: 'عبدالرحمن الزهراني', role: 'مدير فرع', status: 'حاضر', shift: '٨ص - ٤م' },
  { name: 'فهد المطيري', role: 'كاشير', status: 'حاضر', shift: '٩ص - ٥م' },
  { name: 'ماجد الحربي', role: 'مندوب توصيل', status: 'متأخر', shift: '١٠ص - ٦م' },
  { name: 'ريم العنزي', role: 'محاسبة', status: 'حاضر', shift: '٩ص - ٣م' },
  { name: 'سلمان الغامدي', role: 'مساعد مخزن', status: 'إجازة', shift: '—' },
];

export type Doc = { name: string; type: string; days: number };

export const DOCS: Doc[] = [
  { name: 'رخصة البلدية', type: 'رخصة', days: 14 },
  { name: 'عقد الإيجار', type: 'عقد', days: 39 },
  { name: 'شهادة السجل التجاري', type: 'سجل', days: 96 },
  { name: 'الدفاع المدني', type: 'تصريح', days: 152 },
  { name: 'الشهادات الصحية للعمالة', type: 'شهادة', days: 21 },
];

export type Task = { title: string; owner: string; when: string; done: boolean };

export const TASKS: Task[] = [
  { title: 'جرد الثلاجة الرئيسية', owner: 'سلمان', when: 'اليوم ٤م', done: false },
  { title: 'طلب مورد اللحوم', owner: 'عبدالرحمن', when: 'اليوم ٥م', done: false },
  { title: 'تحصيل فاتورة شركة المدار', owner: 'ريم', when: 'غداً', done: false },
  { title: 'إقفال ردية المساء', owner: 'فهد', when: 'اليوم ١١م', done: false },
  { title: 'تحديث قائمة الأسعار', owner: 'عبدالرحمن', when: 'مكتملة', done: true },
];

export const WEEK = [
  { d: 'الأحد', v: 5200 },
  { d: 'الإثنين', v: 6100 },
  { d: 'الثلاثاء', v: 4700 },
  { d: 'الأربعاء', v: 7300 },
  { d: 'الخميس', v: 9800 },
  { d: 'الجمعة', v: 11200 },
  { d: 'السبت', v: 8450 },
];

export const TOP_ITEMS = [
  { name: 'وجبة مندي لحم', qty: 38, revenue: 2470 },
  { name: 'مشاوي مشكلة', qty: 24, revenue: 1920 },
  { name: 'قهوة عربية', qty: 61, revenue: 915 },
  { name: 'عصير طازج', qty: 47, revenue: 705 },
];
