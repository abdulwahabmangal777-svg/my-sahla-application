export type Money = number;

export type IncomeLine = { source: string; channel: string; amount: Money; share: number };
export type ExpenseLine = { category: string; amount: Money; share: number; trend: number };
export type ARLine = { customer: string; invoice: string; amount: Money; age: number; status: 'جارٍ' | 'متأخر' };
export type APLine = { supplier: string; bill: string; amount: Money; due: string; status: 'مستحق' | 'متأخر' | 'مجدول' };
export type PaymentLine = { ref: string; party: string; method: string; direction: 'وارد' | 'صادر'; amount: Money; date: string };

export const INCOME: IncomeLine[] = [
  { source: 'مبيعات الصالة', channel: 'نقطة بيع', amount: 96400, share: 44 },
  { source: 'التوصيل والتطبيق', channel: 'رقمي', amount: 58200, share: 27 },
  { source: 'طلبات الجملة', channel: 'عقود', amount: 41300, share: 19 },
  { source: 'المناسبات والحجوزات', channel: 'مواسم', amount: 21900, share: 10 },
];

export const EXPENSES: ExpenseLine[] = [
  { category: 'مشتريات ومواد خام', amount: 74300, share: 47, trend: 3 },
  { category: 'رواتب وأجور', amount: 41000, share: 26, trend: 0 },
  { category: 'إيجار', amount: 18000, share: 11, trend: 0 },
  { category: 'كهرباء ومياه', amount: 9400, share: 6, trend: 8 },
  { category: 'تسويق', amount: 8100, share: 5, trend: -12 },
  { category: 'صيانة وأخرى', amount: 7600, share: 5, trend: 4 },
];

export const AR: ARLine[] = [
  { customer: 'شركة المدار للمقاولات', invoice: 'INV-٠١١٧', amount: 4850, age: 36, status: 'متأخر' },
  { customer: 'مؤسسة نماء', invoice: 'INV-٠١١٤', amount: 970, age: 42, status: 'متأخر' },
  { customer: 'مطاعم الروشن', invoice: 'INV-٠١١٦', amount: 2100, age: 12, status: 'جارٍ' },
  { customer: 'خالد الدوسري', invoice: 'INV-٠١١٩', amount: 320, age: 5, status: 'جارٍ' },
];

export const AP: APLine[] = [
  { supplier: 'مورد اللحوم الطازجة', bill: 'BILL-٤٢١', amount: 12400, due: 'بعد ٤ أيام', status: 'مستحق' },
  { supplier: 'شركة التعبئة الوطنية', bill: 'BILL-٤١٨', amount: 6300, due: 'متأخرة ٣ أيام', status: 'متأخر' },
  { supplier: 'مؤسسة التمور الذهبية', bill: 'BILL-٤١٢', amount: 3850, due: 'بعد ١٢ يوماً', status: 'مجدول' },
  { supplier: 'صيانة المعدات', bill: 'BILL-٤٠٩', amount: 1900, due: 'بعد ٢٠ يوماً', status: 'مجدول' },
];

export const PAYMENTS: PaymentLine[] = [
  { ref: 'PAY-٩٣١٢', party: 'مؤسسة الواحة', method: 'تحويل بنكي', direction: 'وارد', amount: 4200, date: '٢٥ أغسطس' },
  { ref: 'PAY-٩٣١١', party: 'مورد اللحوم', method: 'سداد', direction: 'صادر', amount: 12400, date: '٢٤ أغسطس' },
  { ref: 'PAY-٩٣١٠', party: 'عملاء نقطة البيع', method: 'شبكة', direction: 'وارد', amount: 8450, date: 'اليوم' },
  { ref: 'PAY-٩٣٠٩', party: 'شركة الكهرباء', method: 'خصم مباشر', direction: 'صادر', amount: 640, date: 'اليوم' },
  { ref: 'PAY-٩٣٠٨', party: 'شركة المدار', method: 'شيك', direction: 'وارد', amount: 8200, date: '٠٤ أغسطس' },
];

export const PL = {
  revenue: 217800,
  cogs: 74300,
  grossProfit: 143500,
  opex: 84100,
  netProfit: 59400,
  vatCollected: 32670,
  vatPaid: 11145,
  vatDue: 21525,
};

export const CASHFLOW = [
  { m: 'مارس', in: 148000, out: 121000 },
  { m: 'أبريل', in: 162000, out: 128000 },
  { m: 'مايو', in: 155000, out: 133000 },
  { m: 'يونيو', in: 178000, out: 139000 },
  { m: 'يوليو', in: 196000, out: 147000 },
  { m: 'أغسطس', in: 217800, out: 158400 },
];

export const MONTHLY_SALES = [
  { m: 'مارس', v: 148000 },
  { m: 'أبريل', v: 162000 },
  { m: 'مايو', v: 155000 },
  { m: 'يونيو', v: 178000 },
  { m: 'يوليو', v: 196000 },
  { m: 'أغسطس', v: 217800 },
];

export const REPORTS = [
  { id: 'daily', name: 'المبيعات اليومية', desc: 'مبيعات كل ردية وكاشير وقناة بيع.', value: '٨٬٤٥٠ ر.س', delta: '٪١٢+' },
  { id: 'monthly', name: 'المبيعات الشهرية', desc: 'مقارنة الشهر بالأشهر السابقة وبالفروع.', value: '٢١٧٬٨٠٠ ر.س', delta: '٪١١+' },
  { id: 'gross', name: 'مجمل الربح', desc: 'الإيراد ناقص تكلفة البضاعة المباعة.', value: '١٤٣٬٥٠٠ ر.س', delta: 'هامش ٪٦٦' },
  { id: 'expenses', name: 'المصروفات', desc: 'توزيع المصروفات حسب البند والفرع.', value: '١٥٨٬٤٠٠ ر.س', delta: '٪٢+' },
  { id: 'net', name: 'صافي الربح', desc: 'الربح بعد كل المصروفات والضرائب.', value: '٥٩٬٤٠٠ ر.س', delta: 'هامش ٪٢٧' },
  { id: 'ar', name: 'ديون العملاء', desc: 'أعمار الديون والمتأخرات.', value: '٨٬٢٤٠ ر.س', delta: '٢ متأخر' },
  { id: 'ap', name: 'ديون الموردين', desc: 'ما عليك للموردين ومواعيد الاستحقاق.', value: '٢٤٬٤٥٠ ر.س', delta: '١ متأخر' },
];
