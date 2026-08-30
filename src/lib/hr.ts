export type EmployeeStatus = 'نشط' | 'إجازة' | 'تحت التجربة' | 'موقوف';
export type Attendance = 'حاضر' | 'متأخر' | 'غائب' | 'إجازة';

export type StaffDoc = { name: string; days: number };

export type Employee = {
  id: string;
  name: string;
  phone: string;
  role: string;
  department: 'التشغيل' | 'المبيعات' | 'المطبخ' | 'المالية' | 'التوصيل' | 'المستودع';
  joined: string;
  salaryRef: string;
  status: EmployeeStatus;
  attendance: Attendance;
  shift: string;
  permissions: string[];
  docs: StaffDoc[];
  tasksOpen: number;
};

export const ROLES: { id: string; name: string; desc: string; perms: string[]; count: number }[] = [
  { id: 'owner', name: 'مالك', desc: 'صلاحيات كاملة على كل الفروع والوحدات.', perms: ['كل الوحدات', 'التقارير المالية', 'الإعدادات', 'إدارة المستخدمين'], count: 1 },
  { id: 'manager', name: 'مدير فرع', desc: 'يدير فرعاً واحداً بما فيه المخزون والموظفون.', perms: ['المبيعات', 'المخزون', 'العمليات', 'تقارير الفرع'], count: 1 },
  { id: 'cashier', name: 'كاشير', desc: 'نقطة البيع والفواتير فقط.', perms: ['نقطة البيع', 'إصدار فاتورة', 'إرجاع محدود'], count: 2 },
  { id: 'accountant', name: 'محاسب', desc: 'المالية والتحصيل والتقارير.', perms: ['المالية', 'الذمم', 'الضريبة', 'التقارير'], count: 1 },
  { id: 'storekeeper', name: 'أمين مستودع', desc: 'الاستلام والصرف والجرد.', perms: ['المخزون', 'أوامر الشراء'], count: 1 },
  { id: 'driver', name: 'مندوب توصيل', desc: 'طلبات التوصيل وتحديث الحالة.', perms: ['طلبات التوصيل'], count: 3 },
];

export const STAFF: Employee[] = [
  {
    id: 'E-101', name: 'عبدالرحمن الزهراني', phone: '0551234567', role: 'مدير فرع', department: 'التشغيل',
    joined: '١٢ يناير ٢٠٢٢', salaryRef: 'PR-1042', status: 'نشط', attendance: 'حاضر', shift: '٨ص - ٤م',
    permissions: ['المبيعات', 'المخزون', 'العمليات'], docs: [{ name: 'عقد عمل', days: 320 }, { name: 'هوية وطنية', days: 540 }], tasksOpen: 2,
  },
  {
    id: 'E-102', name: 'فهد المطيري', phone: '0532345678', role: 'كاشير', department: 'المبيعات',
    joined: '٠٣ مارس ٢٠٢٣', salaryRef: 'PR-1078', status: 'نشط', attendance: 'حاضر', shift: '٩ص - ٥م',
    permissions: ['نقطة البيع', 'إصدار فاتورة'], docs: [{ name: 'عقد عمل', days: 210 }, { name: 'شهادة صحية', days: 21 }], tasksOpen: 1,
  },
  {
    id: 'E-103', name: 'ماجد الحربي', phone: '0543456789', role: 'مندوب توصيل', department: 'التوصيل',
    joined: '٢٠ يونيو ٢٠٢٤', salaryRef: 'PR-1103', status: 'نشط', attendance: 'متأخر', shift: '١٠ص - ٦م',
    permissions: ['طلبات التوصيل'], docs: [{ name: 'رخصة قيادة', days: 45 }, { name: 'شهادة صحية', days: 21 }], tasksOpen: 3,
  },
  {
    id: 'E-104', name: 'ريم العنزي', phone: '0554567890', role: 'محاسبة', department: 'المالية',
    joined: '٠١ سبتمبر ٢٠٢٢', salaryRef: 'PR-1011', status: 'نشط', attendance: 'حاضر', shift: '٩ص - ٣م',
    permissions: ['المالية', 'الذمم', 'التقارير'], docs: [{ name: 'عقد عمل', days: 400 }], tasksOpen: 2,
  },
  {
    id: 'E-105', name: 'سلمان الغامدي', phone: '0565678901', role: 'أمين مستودع', department: 'المستودع',
    joined: '١٤ فبراير ٢٠٢٥', salaryRef: 'PR-1150', status: 'إجازة', attendance: 'إجازة', shift: '—',
    permissions: ['المخزون'], docs: [{ name: 'عقد عمل', days: 165 }, { name: 'شهادة صحية', days: 21 }], tasksOpen: 1,
  },
  {
    id: 'E-106', name: 'يوسف الشهراني', phone: '0576789012', role: 'طاهٍ', department: 'المطبخ',
    joined: '٠٩ مايو ٢٠٢٥', salaryRef: 'PR-1172', status: 'تحت التجربة', attendance: 'حاضر', shift: '١٢م - ١١م',
    permissions: ['شاشة المطبخ'], docs: [{ name: 'شهادة صحية', days: 21 }], tasksOpen: 0,
  },
];

export const PAYROLL_INTEGRATIONS = [
  { name: 'مدد (حماية الأجور)', desc: 'تصدير ملف الرواتب الشهري بصيغة معتمدة.', state: 'جاهز للربط' },
  { name: 'التأمينات الاجتماعية', desc: 'مزامنة بيانات المشتركين والأجور.', state: 'جاهز للربط' },
  { name: 'أنظمة الرواتب الخارجية', desc: 'Webhook + REST API لمزامنة الموظفين والحضور.', state: 'API متاح' },
  { name: 'أجهزة البصمة والحضور', desc: 'استيراد سجلات الدخول والخروج تلقائياً.', state: 'جاهز للربط' },
];
