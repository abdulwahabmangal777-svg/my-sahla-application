export type DocStatus = 'valid' | 'expiring' | 'expired';
export type DocCategory = 'وثائق تجارية' | 'رخص' | 'عقود' | 'شهادات' | 'تأمين' | 'وثائق مركبات' | 'وثائق موظفين';

export type ComplianceDoc = {
  id: string;
  name: string;
  category: DocCategory;
  ref: string;
  issuer: string;
  issued: string;
  expires: string;
  days: number;
  owner: string;
  size: string;
};

export const DOC_CATEGORIES: DocCategory[] = [
  'وثائق تجارية', 'رخص', 'عقود', 'شهادات', 'تأمين', 'وثائق مركبات', 'وثائق موظفين',
];

export const REMINDER_LADDER = [30, 14, 7, 1];

export function statusOf(days: number): DocStatus {
  if (days < 0) return 'expired';
  if (days <= 30) return 'expiring';
  return 'valid';
}

export const STATUS_META: Record<DocStatus, { label: string; dot: string; chip: string }> = {
  valid: { label: 'سارية', dot: 'bg-brand-300', chip: 'bg-brand/10 text-brand' },
  expiring: { label: 'تقترب من الانتهاء', dot: 'bg-accent', chip: 'bg-accent/20 text-accent' },
  expired: { label: 'منتهية', dot: 'bg-red-500', chip: 'bg-red-100 text-red-600' },
};

export const COMPLIANCE_DOCS: ComplianceDoc[] = [
  { id: 'D-01', name: 'رخصة البلدية', category: 'رخص', ref: 'MUN-448127', issuer: 'أمانة منطقة الرياض', issued: '١٤ سبتمبر ٢٠٢٤', expires: '١٤ سبتمبر ٢٠٢٥', days: 14, owner: 'المنشأة', size: '١.٢ م.ب' },
  { id: 'D-02', name: 'الشهادات الصحية للعمالة', category: 'شهادات', ref: 'HC-2211', issuer: 'وزارة الصحة', issued: '٢١ سبتمبر ٢٠٢٤', expires: '٢١ سبتمبر ٢٠٢٥', days: 21, owner: '٤ موظفين', size: '٣.٤ م.ب' },
  { id: 'D-03', name: 'عقد الإيجار — الفرع الرئيسي', category: 'عقود', ref: 'EJAR-99120', issuer: 'منصة إيجار', issued: '٠٨ أكتوبر ٢٠٢٤', expires: '٠٨ أكتوبر ٢٠٢٥', days: 39, owner: 'المنشأة', size: '٨٤٠ ك.ب' },
  { id: 'D-04', name: 'السجل التجاري', category: 'وثائق تجارية', ref: 'CR-1010774411', issuer: 'وزارة التجارة', issued: '٠٣ ديسمبر ٢٠٢٤', expires: '٠٣ ديسمبر ٢٠٢٥', days: 96, owner: 'المنشأة', size: '٥٢٠ ك.ب' },
  { id: 'D-05', name: 'تصريح الدفاع المدني', category: 'رخص', ref: 'CD-77341', issuer: 'الدفاع المدني', issued: '٢٧ يناير ٢٠٢٥', expires: '٢٧ يناير ٢٠٢٦', days: 152, owner: 'المنشأة', size: '١.٠ م.ب' },
  { id: 'D-06', name: 'استمارة المركبة — أ ب ج ٢٤٥١', category: 'وثائق مركبات', ref: 'VR-2451', issuer: 'المرور', issued: '١٠ سبتمبر ٢٠٢٤', expires: '١٠ سبتمبر ٢٠٢٥', days: 10, owner: 'الأسطول', size: '٤١٠ ك.ب' },
  { id: 'D-07', name: 'تأمين المركبات الشامل', category: 'تأمين', ref: 'INS-88213', issuer: 'شركة تأمين معتمدة', issued: '٠١ أغسطس ٢٠٢٤', expires: '٠١ أغسطس ٢٠٢٥', days: -12, owner: '٣ مركبات', size: '٢.١ م.ب' },
  { id: 'D-08', name: 'عقود الموظفين — الدفعة ٢', category: 'وثائق موظفين', ref: 'HR-C-2025', issuer: 'المنشأة', issued: '١٥ فبراير ٢٠٢٥', expires: '١٥ فبراير ٢٠٢٧', days: 320, owner: '٩ موظفين', size: '٦.٣ م.ب' },
  { id: 'D-09', name: 'شهادة الزكاة والضريبة', category: 'شهادات', ref: 'ZTC-5510', issuer: 'هيئة الزكاة والضريبة', issued: '٣٠ أبريل ٢٠٢٥', expires: '٣٠ أبريل ٢٠٢٦', days: 244, owner: 'المنشأة', size: '٣١٠ ك.ب' },
  { id: 'D-10', name: 'عقد الصيانة الدورية', category: 'عقود', ref: 'MNT-3390', issuer: 'مؤسسة الخدمات الفنية', issued: '١٢ يونيو ٢٠٢٥', expires: '١٢ يونيو ٢٠٢٦', days: 287, owner: 'المنشأة', size: '٩٠٠ ك.ب' },
];
