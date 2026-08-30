/* ------------------------------------------------------------------ *
 * Platform-side (SAHLA staff) data. Entirely separate from the
 * business-side tenant data in src/lib/*.
 * ------------------------------------------------------------------ */

export type Trend = { label: string; value: number }[];

export const ADMIN_KPIS = {
  totalBusinesses: 4820,
  activeBusinesses: 3946,
  newRegistrations: 214,
  mrr: 892400,
  churn: 2.4,
  orders: 128940,
  gmv: 41260000,
  aiUsage: 186400,
  apiErrors: 37,
};

export const MRR_TREND: Trend = [
  { label: 'مارس', value: 512000 },
  { label: 'أبريل', value: 578000 },
  { label: 'مايو', value: 634000 },
  { label: 'يونيو', value: 712000 },
  { label: 'يوليو', value: 803000 },
  { label: 'أغسطس', value: 892400 },
];

export const SIGNUP_TREND: Trend = [
  { label: 'الأحد', value: 26 }, { label: 'الإثنين', value: 34 },
  { label: 'الثلاثاء', value: 29 }, { label: 'الأربعاء', value: 41 },
  { label: 'الخميس', value: 38 }, { label: 'الجمعة', value: 19 },
  { label: 'السبت', value: 27 },
];

export const PLAN_SPLIT = [
  { plan: 'البداية', count: 1740, mrr: 0, tone: 'muted' as const },
  { plan: 'النمو', count: 2210, mrr: 660790, tone: 'cyan' as const },
  { plan: 'الاحتراف', count: 792, mrr: 593208, tone: 'amber' as const },
  { plan: 'المؤسسات', count: 78, mrr: 214000, tone: 'violet' as const },
];

export const SECTOR_SPLIT = [
  { name: 'مطاعم ومقاهي', count: 1610 },
  { name: 'تجزئة ومحلات', count: 1428 },
  { name: 'خدمات', count: 942 },
  { name: 'نقل ومواصلات', count: 610 },
  { name: 'أخرى', count: 230 },
];

/* ------------------------------ Businesses ------------------------------ */

export type AdminBusinessStatus = 'نشط' | 'موقوف' | 'تجريبي' | 'بانتظار التوثيق';

export type AdminBusiness = {
  id: string;
  name: string;
  owner: string;
  phone: string;
  type: string;
  city: string;
  plan: string;
  status: AdminBusinessStatus;
  verified: boolean;
  cr: string;
  vat: string;
  users: number;
  orders30: number;
  gmv30: number;
  joined: string;
  lastActive: string;
};

export const ADMIN_BUSINESSES: AdminBusiness[] = [
  { id: 'BZ-10442', name: 'مطعم نجد الأصيل', owner: 'محمد العتيبي', phone: '0551234567', type: 'مطاعم', city: 'الرياض', plan: 'النمو', status: 'نشط', verified: true, cr: '1010774411', vat: '300012345600003', users: 9, orders30: 3820, gmv30: 218400, joined: '١٢ يناير ٢٠٢٥', lastActive: 'قبل ٤ دقائق' },
  { id: 'BZ-10443', name: 'مؤسسة الواحة التجارية', owner: 'سعد القحطاني', phone: '0553311220', type: 'تجزئة', city: 'الدمام', plan: 'الاحتراف', status: 'نشط', verified: true, cr: '2050338812', vat: '311111111100003', users: 21, orders30: 5410, gmv30: 604300, joined: '٠٣ مارس ٢٠٢٤', lastActive: 'قبل ٢٢ دقيقة' },
  { id: 'BZ-10444', name: 'ورشة المحرك الذهبي', owner: 'فهد المطيري', phone: '0532345678', type: 'خدمات', city: 'الخبر', plan: 'النمو', status: 'نشط', verified: true, cr: '2051447722', vat: '302233445500003', users: 6, orders30: 940, gmv30: 96200, joined: '٢٠ يونيو ٢٠٢٤', lastActive: 'قبل ساعة' },
  { id: 'BZ-10445', name: 'نقل الشرق للشاحنات', owner: 'سلطان القحطاني', phone: '0138877665', type: 'نقل', city: 'الجبيل', plan: 'الاحتراف', status: 'نشط', verified: true, cr: '2055991133', vat: '303344556600003', users: 34, orders30: 1280, gmv30: 892000, joined: '١٤ فبراير ٢٠٢٤', lastActive: 'قبل ١١ دقيقة' },
  { id: 'BZ-10446', name: 'كافيه رمّان', owner: 'منال الحربي', phone: '0555667788', type: 'مطاعم', city: 'جدة', plan: 'النمو', status: 'نشط', verified: false, cr: '4030558822', vat: '304455667700003', users: 4, orders30: 2140, gmv30: 74300, joined: '٠٩ مايو ٢٠٢٥', lastActive: 'قبل ٣ ساعات' },
  { id: 'BZ-10447', name: 'مخبز السنابل', owner: 'عبدالرحمن الزهراني', phone: '0544332211', type: 'مطاعم', city: 'بريدة', plan: 'البداية', status: 'تجريبي', verified: false, cr: '1128993344', vat: '—', users: 1, orders30: 180, gmv30: 8900, joined: '٢٢ أغسطس ٢٠٢٥', lastActive: 'قبل يومين' },
  { id: 'BZ-10448', name: 'مغسلة اللمسة', owner: 'ريم العنزي', phone: '0576789012', type: 'خدمات', city: 'مكة', plan: 'النمو', status: 'موقوف', verified: true, cr: '4031229900', vat: '305566778800003', users: 3, orders30: 0, gmv30: 0, joined: '١٨ أكتوبر ٢٠٢٤', lastActive: 'قبل ١٢ يوماً' },
  { id: 'BZ-10449', name: 'إلكترو تك', owner: 'يوسف الشهراني', phone: '0565678901', type: 'تجزئة', city: 'الرياض', plan: 'المؤسسات', status: 'نشط', verified: true, cr: '1010667788', vat: '306677889900003', users: 62, orders30: 8940, gmv30: 1840000, joined: '٠١ سبتمبر ٢٠٢٣', lastActive: 'الآن' },
  { id: 'BZ-10450', name: 'صالون لمار', owner: 'نورة الشمري', phone: '0501122334', type: 'خدمات', city: 'الرياض', plan: 'النمو', status: 'بانتظار التوثيق', verified: false, cr: '1010992211', vat: '307788990000003', users: 5, orders30: 610, gmv30: 42800, joined: '٢٨ أغسطس ٢٠٢٥', lastActive: 'قبل ٥ ساعات' },
  { id: 'BZ-10451', name: 'مستودع البناء الحديث', owner: 'ماجد الحربي', phone: '0543456789', type: 'تجزئة', city: 'الرياض', plan: 'الاحتراف', status: 'نشط', verified: true, cr: '1010445566', vat: '308899001100003', users: 14, orders30: 1720, gmv30: 386000, joined: '١١ ديسمبر ٢٠٢٤', lastActive: 'قبل ٣٥ دقيقة' },
];

export const BUSINESS_ACTIVITY = [
  { at: 'قبل ٤ دقائق', who: 'محمد العتيبي', what: 'أصدر فاتورة INV-00119', kind: 'invoice' },
  { at: 'قبل ٢٢ دقيقة', who: 'فهد المطيري', what: 'سجّل ٨ عمليات بيع في نقطة البيع', kind: 'sale' },
  { at: 'قبل ساعة', who: 'النظام', what: 'تنبيه انتهاء رخصة البلدية (١٤ يوماً)', kind: 'system' },
  { at: 'قبل ٣ ساعات', who: 'ريم العنزي', what: 'غيّرت صلاحيات موظف', kind: 'security' },
  { at: 'أمس', who: 'محمد العتيبي', what: 'ترقية الباقة من البداية إلى النمو', kind: 'billing' },
];

/* -------------------------------- Users -------------------------------- */

export type AdminUser = {
  id: string;
  name: string;
  phone: string;
  email: string;
  scope: 'منصة' | 'منشأة';
  role: string;
  business?: string;
  status: 'نشط' | 'معطّل' | 'مقفل';
  mfa: boolean;
  lastLogin: string;
};

export const ADMIN_USERS: AdminUser[] = [
  { id: 'U-9001', name: 'عمر الدوسري', phone: '0500000001', email: 'omar@sahla.sa', scope: 'منصة', role: 'Super Admin', status: 'نشط', mfa: true, lastLogin: 'قبل ٢ دقيقة' },
  { id: 'U-9002', name: 'لينا القحطاني', phone: '0500000002', email: 'lina@sahla.sa', scope: 'منصة', role: 'Finance Admin', status: 'نشط', mfa: true, lastLogin: 'قبل ١٨ دقيقة' },
  { id: 'U-9003', name: 'تركي الشمري', phone: '0500000003', email: 'turki@sahla.sa', scope: 'منصة', role: 'Support Admin', status: 'نشط', mfa: true, lastLogin: 'قبل ٥ دقائق' },
  { id: 'U-9004', name: 'هند العنزي', phone: '0500000004', email: 'hind@sahla.sa', scope: 'منصة', role: 'Compliance Admin', status: 'نشط', mfa: true, lastLogin: 'أمس ٤:١٢م' },
  { id: 'U-9005', name: 'زياد الغامدي', phone: '0500000005', email: 'ziad@sahla.sa', scope: 'منصة', role: 'Developer', status: 'نشط', mfa: true, lastLogin: 'قبل ٤٢ دقيقة' },
  { id: 'U-9006', name: 'روان الحربي', phone: '0500000006', email: 'rawan@sahla.sa', scope: 'منصة', role: 'Analyst', status: 'معطّل', mfa: false, lastLogin: 'قبل ٩ أيام' },
  { id: 'U-4411', name: 'محمد العتيبي', phone: '0551234567', email: 'm.otaibi@najd.sa', scope: 'منشأة', role: 'Owner', business: 'مطعم نجد الأصيل', status: 'نشط', mfa: true, lastLogin: 'قبل ٤ دقائق' },
  { id: 'U-4412', name: 'فهد المطيري', phone: '0532345678', email: 'fahad@najd.sa', scope: 'منشأة', role: 'Cashier', business: 'مطعم نجد الأصيل', status: 'نشط', mfa: false, lastLogin: 'قبل ٢٢ دقيقة' },
  { id: 'U-4413', name: 'ريم العنزي', phone: '0554567890', email: 'reem@najd.sa', scope: 'منشأة', role: 'Accountant', business: 'مطعم نجد الأصيل', status: 'نشط', mfa: true, lastLogin: 'قبل ٣ ساعات' },
  { id: 'U-4414', name: 'ماجد الحربي', phone: '0543456789', email: 'majed@najd.sa', scope: 'منشأة', role: 'Driver', business: 'مطعم نجد الأصيل', status: 'مقفل', mfa: false, lastLogin: 'قبل ٤ أيام' },
];

export const LOGIN_HISTORY = [
  { user: 'عمر الدوسري', ip: '188.55.12.44', device: 'macOS · Chrome 141', city: 'الرياض', at: 'قبل ٢ دقيقة', ok: true },
  { user: 'تركي الشمري', ip: '188.55.90.12', device: 'Windows · Edge 140', city: 'جدة', at: 'قبل ٥ دقائق', ok: true },
  { user: 'مجهول', ip: '45.148.10.9', device: 'Linux · curl/8.4', city: 'خارج المملكة', at: 'قبل ١٤ دقيقة', ok: false },
  { user: 'زياد الغامدي', ip: '188.55.33.71', device: 'macOS · Safari 18', city: 'الخبر', at: 'قبل ٤٢ دقيقة', ok: true },
  { user: 'روان الحربي', ip: '212.118.4.8', device: 'iOS · SAHLA App', city: 'الرياض', at: 'قبل ٩ أيام', ok: false },
];

export const SESSIONS = [
  { user: 'عمر الدوسري', device: 'MacBook Pro · Chrome', ip: '188.55.12.44', started: 'قبل ٢ ساعة', current: true },
  { user: 'عمر الدوسري', device: 'iPhone 16 · SAHLA App', ip: '212.118.9.3', started: 'قبل يوم', current: false },
  { user: 'تركي الشمري', device: 'Windows · Edge', ip: '188.55.90.12', started: 'قبل ٤ ساعات', current: false },
  { user: 'زياد الغامدي', device: 'macOS · Safari', ip: '188.55.33.71', started: 'قبل ٣٥ دقيقة', current: false },
];

export const SECURITY_EVENTS = [
  { level: 'high', title: '٥ محاولات دخول فاشلة من IP واحد', detail: '45.148.10.9 · تم الحظر تلقائياً لمدة ٣٠ دقيقة', at: 'قبل ١٤ دقيقة' },
  { level: 'medium', title: 'تسجيل دخول من جهاز جديد', detail: 'تركي الشمري · Windows · تم إرسال تأكيد', at: 'قبل ٥ ساعات' },
  { level: 'low', title: 'تفعيل التحقق الثنائي', detail: 'لينا القحطاني فعّلت MFA', at: 'أمس' },
  { level: 'high', title: 'محاولة وصول لمورد محظور', detail: 'Analyst حاول الوصول إلى billing.refund · مرفوض', at: 'قبل يومين' },
];

/* ------------------------------- Billing ------------------------------- */

export const SUBSCRIPTIONS = [
  { id: 'SUB-3301', business: 'مطعم نجد الأصيل', plan: 'النمو', cycle: 'شهري', amount: 299, next: '١٢ سبتمبر', status: 'نشط' },
  { id: 'SUB-3302', business: 'مؤسسة الواحة التجارية', plan: 'الاحتراف', cycle: 'سنوي', amount: 7490, next: '٠٣ مارس', status: 'نشط' },
  { id: 'SUB-3303', business: 'إلكترو تك', plan: 'المؤسسات', cycle: 'سنوي', amount: 48000, next: '٠١ سبتمبر', status: 'نشط' },
  { id: 'SUB-3304', business: 'مغسلة اللمسة', plan: 'النمو', cycle: 'شهري', amount: 299, next: '—', status: 'ملغى' },
  { id: 'SUB-3305', business: 'ورشة المحرك الذهبي', plan: 'النمو', cycle: 'شهري', amount: 299, next: '٢٠ سبتمبر', status: 'نشط' },
  { id: 'SUB-3306', business: 'صالون لمار', plan: 'النمو', cycle: 'شهري', amount: 299, next: '٢٨ سبتمبر', status: 'تجربة' },
];

export const ADMIN_PAYMENTS = [
  { id: 'PAY-88201', business: 'إلكترو تك', amount: 48000, method: 'Mada', status: 'ناجح', at: 'اليوم ١٠:٢٤ص' },
  { id: 'PAY-88200', business: 'مطعم نجد الأصيل', amount: 299, method: 'Visa', status: 'ناجح', at: 'اليوم ٩:١٢ص' },
  { id: 'PAY-88199', business: 'مؤسسة الواحة', amount: 7490, method: 'تحويل بنكي', status: 'ناجح', at: 'أمس' },
  { id: 'PAY-88198', business: 'صالون لمار', amount: 299, method: 'Mada', status: 'فاشل', at: 'أمس' },
  { id: 'PAY-88197', business: 'مخبز السنابل', amount: 299, method: 'Apple Pay', status: 'مسترد', at: 'قبل يومين' },
];

export const REFUNDS = [
  { id: 'RF-1201', business: 'مخبز السنابل', amount: 299, reason: 'إلغاء خلال فترة التجربة', by: 'لينا القحطاني', at: 'قبل يومين', status: 'مكتمل' },
  { id: 'RF-1200', business: 'مغسلة اللمسة', amount: 598, reason: 'خطأ في الفوترة المزدوجة', by: 'لينا القحطاني', at: 'قبل ٥ أيام', status: 'مكتمل' },
  { id: 'RF-1199', business: 'كافيه رمّان', amount: 149, reason: 'خصم تناسبي بعد التخفيض', by: 'نظام آلي', at: 'قبل ٨ أيام', status: 'قيد المعالجة' },
];

export const COUPONS = [
  { code: 'SAHLA25', discount: '٪٢٥', uses: 412, limit: 1000, expires: '٣١ ديسمبر ٢٠٢٥', status: 'نشط' },
  { code: 'RIYADH50', discount: '٪٥٠', uses: 88, limit: 100, expires: '٣٠ سبتمبر ٢٠٢٥', status: 'نشط' },
  { code: 'LAUNCH100', discount: '٪١٠٠ لشهر', uses: 1000, limit: 1000, expires: '٣١ يوليو ٢٠٢٥', status: 'منتهٍ' },
  { code: 'PARTNER15', discount: '٪١٥', uses: 34, limit: 500, expires: '٣١ مارس ٢٠٢٦', status: 'نشط' },
];

export const FAILED_PAYMENTS = [
  { business: 'صالون لمار', amount: 299, reason: 'رصيد غير كافٍ', attempts: 2, next: 'غداً', at: 'أمس' },
  { business: 'مخبز السنابل', amount: 299, reason: 'بطاقة منتهية', attempts: 3, next: 'متوقف', at: 'قبل ٣ أيام' },
  { business: 'مغسلة اللمسة', amount: 299, reason: 'رفض من البنك', attempts: 1, next: 'بعد يومين', at: 'قبل ٤ أيام' },
];

/* ----------------------------- Marketplace ----------------------------- */

export const MP_CATEGORIES = [
  { name: 'مطاعم ومقاهي', listings: 1240, active: true },
  { name: 'بقالات وتموين', listings: 860, active: true },
  { name: 'ورش وصيانة', listings: 540, active: true },
  { name: 'نقل وتوصيل', listings: 410, active: true },
  { name: 'تجميل وعناية', listings: 372, active: true },
  { name: 'فنادق وضيافة', listings: 96, active: false },
];

export const MP_LISTINGS = [
  { id: 'LS-701', business: 'مطعم نجد الأصيل', category: 'مطاعم ومقاهي', city: 'الرياض', rating: 4.8, reviews: 312, status: 'منشور' },
  { id: 'LS-702', business: 'كافيه رمّان', category: 'مطاعم ومقاهي', city: 'جدة', rating: 4.6, reviews: 188, status: 'منشور' },
  { id: 'LS-703', business: 'ورشة المحرك الذهبي', category: 'ورش وصيانة', city: 'الخبر', rating: 4.9, reviews: 96, status: 'منشور' },
  { id: 'LS-704', business: 'مستودع البناء الحديث', category: 'بقالات وتموين', city: 'الرياض', rating: 4.1, reviews: 42, status: 'قيد المراجعة' },
  { id: 'LS-705', business: 'صالون لمار', category: 'تجميل وعناية', city: 'الرياض', rating: 4.8, reviews: 210, status: 'محجوب' },
];

export const MP_REVIEWS = [
  { business: 'مطعم نجد الأصيل', author: 'خالد الد.', stars: 5, text: 'أفضل مندي في الحي، والتوصيل سريع.', at: 'اليوم', flagged: false },
  { business: 'صالون لمار', author: 'مجهول', stars: 1, text: 'محتوى مخالف تم الإبلاغ عنه — قيد المراجعة.', at: 'أمس', flagged: true },
  { business: 'ورشة المحرك الذهبي', author: 'سعد الق.', stars: 5, text: 'أمانة واحترافية في التعامل.', at: 'قبل يومين', flagged: false },
  { business: 'كافيه رمّان', author: 'نورة الش.', stars: 4, text: 'قهوة ممتازة لكن الانتظار طويل وقت الذروة.', at: 'قبل ٣ أيام', flagged: false },
];

export const MP_REPORTS = [
  { id: 'RP-330', target: 'صالون لمار', type: 'محتوى مخالف', by: 'مستخدم', at: 'أمس', status: 'مفتوح' },
  { id: 'RP-329', target: 'مستودع البناء الحديث', type: 'معلومات مضلّلة', by: 'مستخدم', at: 'قبل ٣ أيام', status: 'قيد المراجعة' },
  { id: 'RP-328', target: 'مراجعة مجهولة', type: 'رسائل مزعجة', by: 'نظام آلي', at: 'قبل ٥ أيام', status: 'مغلق' },
];

/* ------------------------------- Support ------------------------------- */

export type Ticket = {
  id: string;
  subject: string;
  business: string;
  requester: string;
  priority: 'عاجل' | 'مرتفع' | 'متوسط' | 'منخفض';
  status: 'مفتوحة' | 'قيد المعالجة' | 'بانتظار العميل' | 'مغلقة';
  agent: string;
  sla: string;
  at: string;
  channel: 'دردشة' | 'بريد' | 'هاتف' | 'واتساب';
};

export const TICKETS: Ticket[] = [
  { id: 'TK-5521', subject: 'فاتورة مرفوضة من منصة فاتورة', business: 'مؤسسة الواحة', requester: 'سعد القحطاني', priority: 'عاجل', status: 'قيد المعالجة', agent: 'تركي الشمري', sla: 'بقي ٥٢ دقيقة', at: 'قبل ٨ دقائق', channel: 'دردشة' },
  { id: 'TK-5520', subject: 'لا تظهر مبيعات الفرع الثاني', business: 'إلكترو تك', requester: 'يوسف الشهراني', priority: 'مرتفع', status: 'مفتوحة', agent: 'غير معيّن', sla: 'بقي ٣ ساعات', at: 'قبل ٢٥ دقيقة', channel: 'بريد' },
  { id: 'TK-5519', subject: 'طلب استرداد اشتراك', business: 'مخبز السنابل', requester: 'عبدالرحمن الزهراني', priority: 'متوسط', status: 'بانتظار العميل', agent: 'لينا القحطاني', sla: 'بقي يوم', at: 'قبل ٣ ساعات', channel: 'واتساب' },
  { id: 'TK-5518', subject: 'طابعة المطبخ لا تستجيب', business: 'مطعم نجد الأصيل', requester: 'فهد المطيري', priority: 'مرتفع', status: 'قيد المعالجة', agent: 'تركي الشمري', sla: 'بقي ١ ساعة', at: 'قبل ٥ ساعات', channel: 'هاتف' },
  { id: 'TK-5517', subject: 'استفسار عن الربط بـ API', business: 'نقل الشرق', requester: 'سلطان القحطاني', priority: 'منخفض', status: 'مغلقة', agent: 'زياد الغامدي', sla: 'مكتمل', at: 'أمس', channel: 'دردشة' },
];

export const COMPLAINTS = [
  { id: 'CP-220', business: 'صالون لمار', about: 'جودة الخدمة في السوق', severity: 'متوسط', status: 'قيد المعالجة', at: 'أمس' },
  { id: 'CP-219', business: 'مخبز السنابل', about: 'تأخر استرداد المبلغ', severity: 'مرتفع', status: 'مصعّدة', at: 'قبل يومين' },
  { id: 'CP-218', business: 'مغسلة اللمسة', about: 'إيقاف الحساب بدون إشعار', severity: 'عالٍ', status: 'مصعّدة', at: 'قبل ٣ أيام' },
];

export const ESCALATIONS = [
  { id: 'ES-44', ticket: 'TK-5521', to: 'فريق الهندسة', reason: 'خطأ تكامل ZATCA متكرر', owner: 'زياد الغامدي', age: '٨ دقائق', level: 'P1' },
  { id: 'ES-43', ticket: 'CP-219', to: 'المالية', reason: 'استرداد متأخر أكثر من ٤٨ ساعة', owner: 'لينا القحطاني', age: 'يومان', level: 'P2' },
  { id: 'ES-42', ticket: 'CP-218', to: 'الامتثال', reason: 'إيقاف حساب محل نزاع', owner: 'هند العنزي', age: '٣ أيام', level: 'P2' },
];

export const CHAT_QUEUE = [
  { name: 'سعد القحطاني', business: 'مؤسسة الواحة', wait: '٠:٤٢', last: 'الفاتورة مازالت مرفوضة؟', agent: 'تركي' },
  { name: 'منال الحربي', business: 'كافيه رمّان', wait: '١:١٨', last: 'كيف أربط الطابعة؟', agent: 'غير معيّن' },
  { name: 'نورة الشمري', business: 'صالون لمار', wait: '٣:٠٥', last: 'متى يتم توثيق الحساب؟', agent: 'غير معيّن' },
];

/* --------------------------------- AI --------------------------------- */

export const AI_USAGE_TREND: Trend = [
  { label: 'الأحد', value: 21400 }, { label: 'الإثنين', value: 26800 },
  { label: 'الثلاثاء', value: 24100 }, { label: 'الأربعاء', value: 29600 },
  { label: 'الخميس', value: 33200 }, { label: 'الجمعة', value: 17900 },
  { label: 'السبت', value: 33400 },
];

export const AI_MODELS = [
  { model: 'sahla-manager-v3', requests: 92400, inTok: 41200000, outTok: 12600000, cost: 18240, p95: '1.9ث' },
  { model: 'sahla-insight-v2', requests: 61800, inTok: 22800000, outTok: 6400000, cost: 9860, p95: '1.2ث' },
  { model: 'sahla-embed-v1', requests: 32200, inTok: 9800000, outTok: 0, cost: 1420, p95: '0.3ث' },
];

export const AI_ERRORS = [
  { at: 'قبل ٦ دقائق', code: 'rate_limit', model: 'sahla-manager-v3', business: 'إلكترو تك', count: 12 },
  { at: 'قبل ٣٤ دقيقة', code: 'tool_timeout', model: 'sahla-manager-v3', business: 'مؤسسة الواحة', count: 4 },
  { at: 'قبل ٢ ساعة', code: 'context_overflow', model: 'sahla-insight-v2', business: 'نقل الشرق', count: 2 },
  { at: 'أمس', code: 'invalid_tool_args', model: 'sahla-manager-v3', business: 'مطعم نجد', count: 7 },
];

export const PROMPT_VERSIONS = [
  { version: 'v3.4.1', name: 'مدير الأعمال اليومي', deployed: 'قبل يومين', traffic: 100, status: 'نشط' },
  { version: 'v3.4.0', name: 'مدير الأعمال اليومي', deployed: 'قبل ١٢ يوماً', traffic: 0, status: 'مؤرشف' },
  { version: 'v2.1.0', name: 'ملخّص المخزون', deployed: 'قبل ٣ أيام', traffic: 100, status: 'نشط' },
  { version: 'v1.9.2-beta', name: 'محلل الربحية', deployed: 'اليوم', traffic: 15, status: 'تجريبي' },
];

export const TOOL_CALLS = [
  { tool: 'get_daily_sales', calls: 41200, success: 99.6, avg: '180مس' },
  { tool: 'get_low_stock_items', calls: 28900, success: 99.9, avg: '96مس' },
  { tool: 'get_overdue_invoices', calls: 19400, success: 98.7, avg: '240مس' },
  { tool: 'get_expiring_documents', calls: 16800, success: 99.9, avg: '88مس' },
  { tool: 'create_purchase_order', calls: 4100, success: 97.2, avg: '520مس' },
];

export const SAFETY_EVENTS = [
  { at: 'قبل ٤٢ دقيقة', type: 'pii_redacted', detail: 'تم حجب رقم هوية في محادثة', severity: 'low' },
  { at: 'قبل ٣ ساعات', type: 'prompt_injection', detail: 'محاولة تجاوز تعليمات النظام — حُجبت', severity: 'high' },
  { at: 'أمس', type: 'out_of_scope', detail: 'طلب استشارة قانونية — تمت إحالته', severity: 'medium' },
  { at: 'قبل يومين', type: 'pii_redacted', detail: 'تم حجب IBAN قبل الإرسال للنموذج', severity: 'low' },
];

/* -------------------------------- System -------------------------------- */

export const API_HEALTH = [
  { service: 'api-gateway', uptime: 99.99, p95: '82مس', rpm: 14200, status: 'healthy' },
  { service: 'auth-service', uptime: 99.98, p95: '110مس', rpm: 3400, status: 'healthy' },
  { service: 'invoice-service', uptime: 99.91, p95: '340مس', rpm: 2100, status: 'degraded' },
  { service: 'zatca-adapter', uptime: 99.72, p95: '1.4ث', rpm: 890, status: 'degraded' },
  { service: 'ai-orchestrator', uptime: 99.96, p95: '1.9ث', rpm: 1260, status: 'healthy' },
  { service: 'notification-worker', uptime: 100, p95: '46مس', rpm: 5800, status: 'healthy' },
];

export const SYSTEM_LOGS = [
  { at: '17:42:11', level: 'error', service: 'zatca-adapter', msg: 'Clearance request timed out after 8000ms (invoice INV-00115)' },
  { at: '17:41:58', level: 'warn', service: 'invoice-service', msg: 'Retry 2/3 for submission batch #4412' },
  { at: '17:40:03', level: 'info', service: 'api-gateway', msg: 'Rate limit applied to business BZ-10449 (1200 req/min)' },
  { at: '17:38:44', level: 'error', service: 'auth-service', msg: '5 failed OTP attempts from 45.148.10.9 — IP throttled' },
  { at: '17:36:20', level: 'info', service: 'notification-worker', msg: 'Dispatched 1,204 document expiry reminders' },
  { at: '17:34:02', level: 'warn', service: 'ai-orchestrator', msg: 'Model sahla-manager-v3 latency p95 above 1.8s threshold' },
];

export const JOBS = [
  { name: 'document-expiry-reminders', schedule: 'كل يوم ٠٦:٠٠', last: 'قبل ٦ ساعات', duration: '42ث', status: 'ناجح' },
  { name: 'subscription-renewals', schedule: 'كل يوم ٠١:٠٠', last: 'قبل ١١ ساعة', duration: '2د ١٤ث', status: 'ناجح' },
  { name: 'zatca-retry-queue', schedule: 'كل ١٠ دقائق', last: 'قبل ٤ دقائق', duration: '8ث', status: 'فشل جزئي' },
  { name: 'nightly-analytics-rollup', schedule: 'كل يوم ٠٢:٣٠', last: 'قبل ١٥ ساعة', duration: '6د ٤٢ث', status: 'ناجح' },
  { name: 'inactive-trial-cleanup', schedule: 'أسبوعياً الأحد', last: 'قبل ٣ أيام', duration: '1د ٠٢ث', status: 'ناجح' },
];

export const WEBHOOKS = [
  { url: 'https://erp.electrotech.sa/hooks/sahla', event: 'invoice.created', business: 'إلكترو تك', success: 99.4, last: 'قبل دقيقة', status: 'نشط' },
  { url: 'https://alwaha.sa/api/sahla-sync', event: 'order.completed', business: 'مؤسسة الواحة', success: 97.8, last: 'قبل ٣ دقائق', status: 'نشط' },
  { url: 'https://fleet.sharq.sa/webhook', event: 'document.expiring', business: 'نقل الشرق', success: 88.2, last: 'قبل ٢ ساعة', status: 'يعاني' },
  { url: 'https://hooks.zapier.com/sahla/9182', event: 'customer.created', business: 'مطعم نجد', success: 100, last: 'قبل ١٢ دقيقة', status: 'نشط' },
];

export const INTEGRATIONS = [
  { name: 'ZATCA Fatoora', kind: 'امتثال', businesses: 3120, status: 'متصل' },
  { name: 'Mada / مدى', kind: 'مدفوعات', businesses: 2840, status: 'متصل' },
  { name: 'مدد لحماية الأجور', kind: 'رواتب', businesses: 610, status: 'جاهز للربط' },
  { name: 'WhatsApp Business API', kind: 'إشعارات', businesses: 1980, status: 'متصل' },
  { name: 'التأمينات الاجتماعية', kind: 'موارد بشرية', businesses: 0, status: 'جاهز للربط' },
];

/* ------------------------------ Audit log ------------------------------ */

export type AuditEntry = {
  id: string;
  at: string;
  user: string;
  business: string;
  action: string;
  resourceType: string;
  resourceId: string;
  before?: string;
  after?: string;
  ip: string;
  agent: string;
};

export const AUDIT_LOGS: AuditEntry[] = [
  { id: 'AL-99312', at: 'اليوم ١٧:٤٢', user: 'أحمد العتيبي', business: 'مطعم نجد الأصيل', action: 'update', resourceType: 'invoice', resourceId: '#10028', before: 'SAR 4,000', after: 'SAR 4,500', ip: '188.55.12.44', agent: 'Chrome 141 · macOS' },
  { id: 'AL-99311', at: 'اليوم ١٧:٢٠', user: 'عمر الدوسري', business: '— (منصة)', action: 'suspend', resourceType: 'business', resourceId: 'BZ-10448', before: 'نشط', after: 'موقوف', ip: '188.55.12.44', agent: 'Chrome 141 · macOS' },
  { id: 'AL-99310', at: 'اليوم ١٦:٥٤', user: 'لينا القحطاني', business: 'مخبز السنابل', action: 'refund', resourceType: 'payment', resourceId: 'PAY-88197', before: 'SAR 299', after: 'SAR 0', ip: '188.55.77.10', agent: 'Edge 140 · Windows' },
  { id: 'AL-99309', at: 'اليوم ١٥:٣١', user: 'ريم العنزي', business: 'مطعم نجد الأصيل', action: 'update', resourceType: 'business_user', resourceId: 'U-4412', before: 'Cashier', after: 'Manager', ip: '212.118.4.8', agent: 'SAHLA App · iOS' },
  { id: 'AL-99308', at: 'اليوم ١٤:٠٢', user: 'هند العنزي', business: '— (منصة)', action: 'verify', resourceType: 'business', resourceId: 'BZ-10444', before: 'غير موثق', after: 'موثق', ip: '188.55.21.90', agent: 'Chrome 141 · Windows' },
  { id: 'AL-99307', at: 'أمس ٢٢:١٨', user: 'زياد الغامدي', business: '— (منصة)', action: 'deploy', resourceType: 'prompt_version', resourceId: 'v3.4.1', before: 'v3.4.0', after: 'v3.4.1', ip: '188.55.33.71', agent: 'Safari 18 · macOS' },
  { id: 'AL-99306', at: 'أمس ١٩:٤٥', user: 'محمد العتيبي', business: 'مطعم نجد الأصيل', action: 'delete', resourceType: 'product', resourceId: 'M-07', before: 'كنافة بالقشطة', after: '—', ip: '188.55.12.44', agent: 'Chrome 141 · macOS' },
];
