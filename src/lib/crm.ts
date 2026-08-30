export type TimelineKind = 'order' | 'payment' | 'support' | 'note' | 'invoice' | 'loyalty';

export type TimelineEvent = {
  date: string;
  kind: TimelineKind;
  title: string;
  detail: string;
  amount?: number;
};

export type CustomerProfile = {
  id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  orders: number;
  totalSpending: number;
  lastOrder: string;
  outstanding: number;
  loyaltyPoints: number;
  tier: 'برونزي' | 'فضي' | 'ذهبي' | 'بلاتيني';
  tags: string[];
  notes: { at: string; by: string; text: string }[];
  timeline: TimelineEvent[];
};

export const CRM: CustomerProfile[] = [
  {
    id: 'C-1042',
    name: 'مؤسسة الواحة التجارية',
    phone: '0553311220',
    email: 'orders@alwaha.sa',
    address: 'طريق الأمير سلطان، مبنى ٢٤٤٥',
    city: 'الرياض · الملقا',
    orders: 42,
    totalSpending: 38400,
    lastOrder: '٢٨ أغسطس',
    outstanding: 0,
    loyaltyPoints: 3840,
    tier: 'بلاتيني',
    tags: ['جملة', 'دفع فوري', 'عقد سنوي'],
    notes: [
      { at: '٢٦ أغسطس', by: 'ريم', text: 'يفضّل التوريد صباح الأحد قبل ١١ صباحاً.' },
      { at: '١٢ يوليو', by: 'عبدالرحمن', text: 'تم الاتفاق على خصم ٪٥ على الطلبات فوق ١٠ آلاف.' },
    ],
    timeline: [
      { date: '٢٨ أغسطس', kind: 'order', title: 'طلب #١٠٢٩١', detail: '١٤ صنفاً · توريد للفرع الرئيسي', amount: 1320 },
      { date: '٢٥ أغسطس', kind: 'payment', title: 'دفعة مستلمة', detail: 'تحويل بنكي · مطابق للفاتورة INV-٠١١٢', amount: 4200 },
      { date: '٢١ أغسطس', kind: 'order', title: 'طلب #١٠١٢٣', detail: '٩ أصناف · طلب جملة', amount: 2860 },
      { date: '١٨ أغسطس', kind: 'support', title: 'طلب دعم', detail: 'تأخر توصيل شحنة — تمت المعالجة خلال ٣ ساعات' },
      { date: '١٤ أغسطس', kind: 'invoice', title: 'فاتورة INV-٠١١٢', detail: 'فاتورة ضريبية مرسلة إلى ZATCA', amount: 4200 },
      { date: '٠٢ أغسطس', kind: 'loyalty', title: 'نقاط ولاء', detail: 'رفع الفئة إلى بلاتيني · +٤٢٠ نقطة' },
    ],
  },
  {
    id: 'C-1043',
    name: 'خالد الدوسري',
    phone: '0501122334',
    email: 'khalid.d@gmail.com',
    address: 'حي الياسمين، شارع الأريج',
    city: 'الرياض · الياسمين',
    orders: 18,
    totalSpending: 5240,
    lastOrder: '٢٧ أغسطس',
    outstanding: 320,
    loyaltyPoints: 524,
    tier: 'فضي',
    tags: ['متكرر', 'توصيل'],
    notes: [{ at: '٢٠ أغسطس', by: 'فهد', text: 'يطلب دائماً بدون بصل · حساسية.' }],
    timeline: [
      { date: '٢٧ أغسطس', kind: 'order', title: 'طلب #١٠٢٨٤', detail: 'توصيل · ٤٥ دقيقة', amount: 180 },
      { date: '٢٢ أغسطس', kind: 'note', title: 'ملاحظة', detail: 'طلب فاتورة باسم المنشأة' },
      { date: '١٩ أغسطس', kind: 'order', title: 'طلب #١٠١٩٨', detail: 'استلام من الفرع', amount: 240 },
      { date: '١٥ أغسطس', kind: 'payment', title: 'دفعة جزئية', detail: 'نقدي · تبقّى ٣٢٠ ر.س', amount: 500 },
    ],
  },
  {
    id: 'C-1044',
    name: 'شركة المدار للمقاولات',
    phone: '0138877665',
    email: 'accounts@almadar.com.sa',
    address: 'المنطقة الصناعية الثانية',
    city: 'الدمام · الفيصلية',
    orders: 7,
    totalSpending: 21600,
    lastOrder: '١٦ أغسطس',
    outstanding: 4850,
    loyaltyPoints: 2160,
    tier: 'ذهبي',
    tags: ['عقد', 'آجل ٣٠ يوم'],
    notes: [{ at: '٢٩ أغسطس', by: 'ريم', text: 'متأخر ٦ أيام · تم إرسال تذكير واتساب.' }],
    timeline: [
      { date: '٢٩ أغسطس', kind: 'support', title: 'تذكير تحصيل', detail: 'رسالة واتساب تلقائية للفاتورة INV-٠١١٧' },
      { date: '١٦ أغسطس', kind: 'order', title: 'طلب #١٠٠٩٤', detail: 'توريد موقع المشروع', amount: 4850 },
      { date: '١٦ أغسطس', kind: 'invoice', title: 'فاتورة INV-٠١١٧', detail: 'مستحقة خلال ٣٠ يوماً', amount: 4850 },
      { date: '٠٤ أغسطس', kind: 'payment', title: 'دفعة مستلمة', detail: 'شيك مصدّق', amount: 8200 },
    ],
  },
  {
    id: 'C-1045',
    name: 'نورة الشمري',
    phone: '0555667788',
    email: 'noura.sh@outlook.com',
    address: 'حي النرجس، مجمع الواحة',
    city: 'الرياض · النرجس',
    orders: 11,
    totalSpending: 2980,
    lastOrder: '٢٨ أغسطس',
    outstanding: 0,
    loyaltyPoints: 298,
    tier: 'برونزي',
    tags: ['تطبيق', 'جديدة'],
    notes: [],
    timeline: [
      { date: '٢٨ أغسطس', kind: 'order', title: 'طلب #١٠٢٩٠', detail: 'طلب عبر التطبيق', amount: 310 },
      { date: '٢٣ أغسطس', kind: 'loyalty', title: 'استبدال نقاط', detail: '١٥٠ نقطة مقابل مشروب مجاني' },
      { date: '١٧ أغسطس', kind: 'order', title: 'طلب #١٠١٨٢', detail: 'استلام من السيارة', amount: 145 },
    ],
  },
  {
    id: 'C-1046',
    name: 'سعد القحطاني',
    phone: '0544332211',
    email: 'saad.q@gmail.com',
    address: 'حي الروضة',
    city: 'جدة · الروضة',
    orders: 5,
    totalSpending: 1180,
    lastOrder: '٢٠ أغسطس',
    outstanding: 0,
    loyaltyPoints: 118,
    tier: 'برونزي',
    tags: ['جديد'],
    notes: [],
    timeline: [
      { date: '٢٠ أغسطس', kind: 'order', title: 'طلب #١٠١٩٠', detail: 'كاشير ٢', amount: 96 },
      { date: '١١ أغسطس', kind: 'order', title: 'طلب #١٠١٤٥', detail: 'كاشير ١', amount: 212 },
    ],
  },
];

export const TIER_TONE: Record<CustomerProfile['tier'], string> = {
  'برونزي': 'bg-sand-2 text-muted',
  'فضي': 'bg-brand/10 text-brand',
  'ذهبي': 'bg-accent/20 text-accent',
  'بلاتيني': 'bg-ink text-accent-200',
};
