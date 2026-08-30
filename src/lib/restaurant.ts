export type MenuItem = {
  id: string;
  name: string;
  category: string;
  price: number;
  cost: number;
  modifiers: string[];
  available: boolean;
  sold: number;
};

export const MENU_CATEGORIES = ['الأطباق الرئيسية', 'المقبلات', 'المشاوي', 'المشروبات', 'الحلويات'];

export const MENU: MenuItem[] = [
  { id: 'M-01', name: 'مندي لحم', category: 'الأطباق الرئيسية', price: 65, cost: 28, modifiers: ['حجم عائلي', 'بدون بصل', 'صلصة حارة'], available: true, sold: 38 },
  { id: 'M-02', name: 'مندي دجاج', category: 'الأطباق الرئيسية', price: 45, cost: 18, modifiers: ['نصف دجاجة', 'دجاجة كاملة'], available: true, sold: 52 },
  { id: 'M-03', name: 'مشاوي مشكلة', category: 'المشاوي', price: 80, cost: 41, modifiers: ['متوسط النضج', 'إضافة كبدة'], available: true, sold: 24 },
  { id: 'M-04', name: 'سلطة فتوش', category: 'المقبلات', price: 22, cost: 7, modifiers: ['بدون خبز', 'دبس رمان إضافي'], available: true, sold: 31 },
  { id: 'M-05', name: 'قهوة عربية', category: 'المشروبات', price: 15, cost: 3, modifiers: ['زعفران', 'هيل'], available: true, sold: 61 },
  { id: 'M-06', name: 'عصير طازج', category: 'المشروبات', price: 15, cost: 5, modifiers: ['برتقال', 'مانجو', 'بدون سكر'], available: true, sold: 47 },
  { id: 'M-07', name: 'كنافة بالقشطة', category: 'الحلويات', price: 28, cost: 11, modifiers: ['إضافة فستق'], available: false, sold: 12 },
  { id: 'M-08', name: 'شوربة عدس', category: 'المقبلات', price: 14, cost: 4, modifiers: ['ليمون إضافي'], available: true, sold: 26 },
];

export type Table = { no: string; seats: number; state: 'مشغولة' | 'متاحة' | 'محجوزة' | 'تنظيف'; since?: string; guests?: number; bill?: number };

export const TABLES: Table[] = [
  { no: '١', seats: 4, state: 'مشغولة', since: '٤٢ د', guests: 3, bill: 245 },
  { no: '٢', seats: 2, state: 'متاحة' },
  { no: '٣', seats: 6, state: 'مشغولة', since: '١٨ د', guests: 5, bill: 480 },
  { no: '٤', seats: 4, state: 'محجوزة', since: '٨:٣٠م' },
  { no: '٥', seats: 2, state: 'تنظيف' },
  { no: '٦', seats: 8, state: 'مشغولة', since: '١ س ٥ د', guests: 7, bill: 920 },
  { no: '٧', seats: 4, state: 'متاحة' },
  { no: '٨', seats: 4, state: 'محجوزة', since: '٩:٠٠م' },
  { no: '٩', seats: 2, state: 'متاحة' },
  { no: '١٠', seats: 6, state: 'مشغولة', since: '٢٩ د', guests: 4, bill: 310 },
  { no: '١١', seats: 4, state: 'متاحة' },
  { no: '١٢', seats: 2, state: 'متاحة' },
];

export type KitchenTicket = {
  id: string;
  source: 'صالة' | 'توصيل' | 'سفري' | 'تطبيق';
  where: string;
  items: { name: string; qty: number; note?: string }[];
  minutes: number;
  state: 'جديد' | 'قيد التحضير' | 'جاهز';
};

export const KITCHEN: KitchenTicket[] = [
  { id: '#١٢٨', source: 'صالة', where: 'طاولة ٣', items: [{ name: 'مندي لحم', qty: 2 }, { name: 'فتوش', qty: 1, note: 'بدون خبز' }], minutes: 4, state: 'قيد التحضير' },
  { id: '#١٢٩', source: 'توصيل', where: 'حي الياسمين', items: [{ name: 'مندي دجاج', qty: 1 }, { name: 'عصير طازج', qty: 2 }], minutes: 2, state: 'جديد' },
  { id: '#١٣٠', source: 'سفري', where: 'الكاشير ٢', items: [{ name: 'مشاوي مشكلة', qty: 1, note: 'متوسط النضج' }], minutes: 11, state: 'قيد التحضير' },
  { id: '#١٣١', source: 'تطبيق', where: 'طلب أونلاين', items: [{ name: 'قهوة عربية', qty: 3 }, { name: 'كنافة', qty: 1 }], minutes: 15, state: 'جاهز' },
  { id: '#١٣٢', source: 'صالة', where: 'طاولة ٦', items: [{ name: 'مندي لحم', qty: 3 }, { name: 'شوربة عدس', qty: 4 }], minutes: 7, state: 'قيد التحضير' },
];

export type Delivery = { id: string; driver: string; area: string; eta: string; total: number; state: 'في الطريق' | 'جاهز للاستلام' | 'مسلّم' };

export const DELIVERIES: Delivery[] = [
  { id: '#١٢٦', driver: 'ماجد الحربي', area: 'الياسمين', eta: '١٢ د', total: 180, state: 'في الطريق' },
  { id: '#١٢٩', driver: 'غير معيّن', area: 'النرجس', eta: '—', total: 235, state: 'جاهز للاستلام' },
  { id: '#١٢٢', driver: 'سعد العتيبي', area: 'الملقا', eta: 'مسلّم', total: 96, state: 'مسلّم' },
  { id: '#١٢٠', driver: 'ماجد الحربي', area: 'الروضة', eta: 'مسلّم', total: 142, state: 'مسلّم' },
];

export type Reservation = { name: string; phone: string; guests: number; time: string; table: string; state: 'مؤكد' | 'بانتظار التأكيد' };

export const RESERVATIONS: Reservation[] = [
  { name: 'عائلة العتيبي', phone: '0551234567', guests: 6, time: '٨:٣٠م', table: 'طاولة ٤', state: 'مؤكد' },
  { name: 'أ.خالد الدوسري', phone: '0501122334', guests: 4, time: '٩:٠٠م', table: 'طاولة ٨', state: 'مؤكد' },
  { name: 'مناسبة عمل · مؤسسة الواحة', phone: '0553311220', guests: 10, time: '١٠:٠٠م', table: 'القسم الخارجي', state: 'بانتظار التأكيد' },
];
