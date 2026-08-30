/* RBAC model:  Role → Permissions → Resources → Actions */

export type Scope = 'platform' | 'business';

export type RoleDef = {
  id: string;
  name: string;
  ar: string;
  scope: Scope;
  desc: string;
  users: number;
};

export const PLATFORM_ROLES: RoleDef[] = [
  { id: 'super_admin', name: 'Super Admin', ar: 'مدير عام', scope: 'platform', desc: 'صلاحية كاملة على المنصة بما فيها إدارة المدراء.', users: 2 },
  { id: 'admin', name: 'Admin', ar: 'مدير', scope: 'platform', desc: 'إدارة المنشآت والمستخدمين دون الإعدادات الحرجة.', users: 5 },
  { id: 'finance_admin', name: 'Finance Admin', ar: 'مدير مالي', scope: 'platform', desc: 'الاشتراكات، المدفوعات، الاسترداد والقسائم.', users: 3 },
  { id: 'support_admin', name: 'Support Admin', ar: 'مدير دعم', scope: 'platform', desc: 'التذاكر، المحادثات والتصعيد.', users: 8 },
  { id: 'compliance_admin', name: 'Compliance Admin', ar: 'مدير امتثال', scope: 'platform', desc: 'التوثيق، الوثائق، البلاغات وسجل التدقيق.', users: 2 },
  { id: 'developer', name: 'Developer', ar: 'مطور', scope: 'platform', desc: 'صحة الـ API، السجلات، المهام والتكاملات.', users: 6 },
  { id: 'analyst', name: 'Analyst', ar: 'محلل', scope: 'platform', desc: 'قراءة التقارير والمؤشرات فقط — بلا تعديل.', users: 4 },
];

export const BUSINESS_ROLES: RoleDef[] = [
  { id: 'owner', name: 'Owner', ar: 'مالك', scope: 'business', desc: 'كل وحدات المنشأة والإعدادات والفوترة.', users: 4820 },
  { id: 'manager', name: 'Manager', ar: 'مدير فرع', scope: 'business', desc: 'تشغيل الفرع: مبيعات، مخزون، موظفون.', users: 3140 },
  { id: 'accountant', name: 'Accountant', ar: 'محاسب', scope: 'business', desc: 'المالية، الذمم، الفواتير والتقارير.', users: 1980 },
  { id: 'cashier', name: 'Cashier', ar: 'كاشير', scope: 'business', desc: 'نقطة البيع وإصدار الفواتير فقط.', users: 7420 },
  { id: 'employee', name: 'Employee', ar: 'موظف', scope: 'business', desc: 'المهام والحضور الشخصي.', users: 9210 },
  { id: 'driver', name: 'Driver', ar: 'سائق / مندوب', scope: 'business', desc: 'طلبات التوصيل وحالة الرحلة.', users: 2640 },
  { id: 'kitchen', name: 'Kitchen Staff', ar: 'طاقم المطبخ', scope: 'business', desc: 'شاشة المطبخ وطابور الطلبات.', users: 1870 },
];

export type Resource = {
  key: string;
  ar: string;
  actions: string[];
};

/** Resources → Actions catalogue (business scope). */
export const RESOURCES: Resource[] = [
  { key: 'sales', ar: 'المبيعات', actions: ['view', 'create', 'refund', 'discount'] },
  { key: 'inventory', ar: 'المخزون', actions: ['view', 'adjust', 'transfer'] },
  { key: 'finance', ar: 'المالية', actions: ['view', 'create', 'export'] },
  { key: 'customers', ar: 'العملاء', actions: ['view', 'create', 'delete'] },
  { key: 'employees', ar: 'الموظفون', actions: ['view', 'manage'] },
  { key: 'documents', ar: 'الوثائق', actions: ['view', 'upload', 'delete'] },
  { key: 'settings', ar: 'الإعدادات', actions: ['view', 'manage'] },
];

/**
 * The permission matrix. `true` = granted.
 * Anything absent is denied by default (deny-by-default RBAC).
 */
export const MATRIX: Record<string, Record<string, boolean>> = {
  owner: {
    'sales.view': true, 'sales.create': true, 'sales.refund': true, 'sales.discount': true,
    'inventory.view': true, 'inventory.adjust': true, 'inventory.transfer': true,
    'finance.view': true, 'finance.create': true, 'finance.export': true,
    'customers.view': true, 'customers.create': true, 'customers.delete': true,
    'employees.view': true, 'employees.manage': true,
    'documents.view': true, 'documents.upload': true, 'documents.delete': true,
    'settings.view': true, 'settings.manage': true,
  },
  manager: {
    'sales.view': true, 'sales.create': true, 'sales.refund': true, 'sales.discount': true,
    'inventory.view': true, 'inventory.adjust': true, 'inventory.transfer': true,
    'finance.view': true, 'finance.create': false, 'finance.export': false,
    'customers.view': true, 'customers.create': true, 'customers.delete': false,
    'employees.view': true, 'employees.manage': true,
    'documents.view': true, 'documents.upload': true, 'documents.delete': false,
    'settings.view': true, 'settings.manage': false,
  },
  accountant: {
    'sales.view': true, 'sales.create': false, 'sales.refund': false, 'sales.discount': false,
    'inventory.view': true, 'inventory.adjust': false, 'inventory.transfer': false,
    'finance.view': true, 'finance.create': true, 'finance.export': true,
    'customers.view': true, 'customers.create': false, 'customers.delete': false,
    'employees.view': true, 'employees.manage': false,
    'documents.view': true, 'documents.upload': true, 'documents.delete': false,
    'settings.view': true, 'settings.manage': false,
  },
  cashier: {
    'sales.view': true, 'sales.create': true, 'sales.refund': false, 'sales.discount': false,
    'inventory.view': true, 'inventory.adjust': false, 'inventory.transfer': false,
    'finance.view': false, 'finance.create': false, 'finance.export': false,
    'customers.view': true, 'customers.create': true, 'customers.delete': false,
    'employees.view': false, 'employees.manage': false,
    'documents.view': false, 'documents.upload': false, 'documents.delete': false,
    'settings.view': false, 'settings.manage': false,
  },
  employee: {
    'sales.view': true, 'sales.create': true, 'sales.refund': false, 'sales.discount': false,
    'inventory.view': true, 'inventory.adjust': false, 'inventory.transfer': false,
    'finance.view': false, 'finance.create': false, 'finance.export': false,
    'customers.view': true, 'customers.create': false, 'customers.delete': false,
    'employees.view': false, 'employees.manage': false,
    'documents.view': false, 'documents.upload': false, 'documents.delete': false,
    'settings.view': false, 'settings.manage': false,
  },
  driver: {
    'sales.view': true, 'sales.create': false, 'sales.refund': false, 'sales.discount': false,
    'inventory.view': false, 'inventory.adjust': false, 'inventory.transfer': false,
    'finance.view': false, 'finance.create': false, 'finance.export': false,
    'customers.view': true, 'customers.create': false, 'customers.delete': false,
    'employees.view': false, 'employees.manage': false,
    'documents.view': true, 'documents.upload': false, 'documents.delete': false,
    'settings.view': false, 'settings.manage': false,
  },
  kitchen: {
    'sales.view': true, 'sales.create': false, 'sales.refund': false, 'sales.discount': false,
    'inventory.view': true, 'inventory.adjust': false, 'inventory.transfer': false,
    'finance.view': false, 'finance.create': false, 'finance.export': false,
    'customers.view': false, 'customers.create': false, 'customers.delete': false,
    'employees.view': false, 'employees.manage': false,
    'documents.view': false, 'documents.upload': false, 'documents.delete': false,
    'settings.view': false, 'settings.manage': false,
  },
};

/** Platform-scope resources are separate from tenant resources. */
export const PLATFORM_RESOURCES: Resource[] = [
  { key: 'businesses', ar: 'المنشآت', actions: ['view', 'suspend', 'verify', 'change_plan'] },
  { key: 'users', ar: 'المستخدمون', actions: ['view', 'manage', 'impersonate'] },
  { key: 'billing', ar: 'الفوترة', actions: ['view', 'refund', 'coupon'] },
  { key: 'support', ar: 'الدعم', actions: ['view', 'reply', 'escalate'] },
  { key: 'ai', ar: 'الذكاء الاصطناعي', actions: ['view', 'deploy_prompt'] },
  { key: 'system', ar: 'النظام', actions: ['view', 'replay_job', 'manage'] },
  { key: 'audit', ar: 'سجل التدقيق', actions: ['view', 'export'] },
];

export const PLATFORM_MATRIX: Record<string, Record<string, boolean>> = {
  super_admin: Object.fromEntries(
    PLATFORM_RESOURCES.flatMap((r) => r.actions.map((a) => [`${r.key}.${a}`, true])),
  ),
  admin: {
    'businesses.view': true, 'businesses.suspend': true, 'businesses.verify': true, 'businesses.change_plan': true,
    'users.view': true, 'users.manage': true, 'users.impersonate': false,
    'billing.view': true, 'billing.refund': false, 'billing.coupon': false,
    'support.view': true, 'support.reply': true, 'support.escalate': true,
    'ai.view': true, 'ai.deploy_prompt': false,
    'system.view': true, 'system.replay_job': false, 'system.manage': false,
    'audit.view': true, 'audit.export': false,
  },
  finance_admin: {
    'businesses.view': true, 'businesses.suspend': false, 'businesses.verify': false, 'businesses.change_plan': true,
    'users.view': true, 'users.manage': false, 'users.impersonate': false,
    'billing.view': true, 'billing.refund': true, 'billing.coupon': true,
    'support.view': true, 'support.reply': false, 'support.escalate': false,
    'ai.view': false, 'ai.deploy_prompt': false,
    'system.view': false, 'system.replay_job': false, 'system.manage': false,
    'audit.view': true, 'audit.export': true,
  },
  support_admin: {
    'businesses.view': true, 'businesses.suspend': false, 'businesses.verify': false, 'businesses.change_plan': false,
    'users.view': true, 'users.manage': false, 'users.impersonate': true,
    'billing.view': true, 'billing.refund': false, 'billing.coupon': false,
    'support.view': true, 'support.reply': true, 'support.escalate': true,
    'ai.view': false, 'ai.deploy_prompt': false,
    'system.view': false, 'system.replay_job': false, 'system.manage': false,
    'audit.view': true, 'audit.export': false,
  },
  compliance_admin: {
    'businesses.view': true, 'businesses.suspend': true, 'businesses.verify': true, 'businesses.change_plan': false,
    'users.view': true, 'users.manage': false, 'users.impersonate': false,
    'billing.view': false, 'billing.refund': false, 'billing.coupon': false,
    'support.view': true, 'support.reply': false, 'support.escalate': true,
    'ai.view': true, 'ai.deploy_prompt': false,
    'system.view': false, 'system.replay_job': false, 'system.manage': false,
    'audit.view': true, 'audit.export': true,
  },
  developer: {
    'businesses.view': true, 'businesses.suspend': false, 'businesses.verify': false, 'businesses.change_plan': false,
    'users.view': false, 'users.manage': false, 'users.impersonate': false,
    'billing.view': false, 'billing.refund': false, 'billing.coupon': false,
    'support.view': true, 'support.reply': false, 'support.escalate': false,
    'ai.view': true, 'ai.deploy_prompt': true,
    'system.view': true, 'system.replay_job': true, 'system.manage': true,
    'audit.view': true, 'audit.export': false,
  },
  analyst: {
    'businesses.view': true, 'businesses.suspend': false, 'businesses.verify': false, 'businesses.change_plan': false,
    'users.view': true, 'users.manage': false, 'users.impersonate': false,
    'billing.view': true, 'billing.refund': false, 'billing.coupon': false,
    'support.view': true, 'support.reply': false, 'support.escalate': false,
    'ai.view': true, 'ai.deploy_prompt': false,
    'system.view': true, 'system.replay_job': false, 'system.manage': false,
    'audit.view': true, 'audit.export': true,
  },
};

/** Single source of truth for an access decision. */
export function can(role: string, permission: string, scope: Scope = 'business'): boolean {
  const table = scope === 'platform' ? PLATFORM_MATRIX : MATRIX;
  return table[role]?.[permission] === true;
}
