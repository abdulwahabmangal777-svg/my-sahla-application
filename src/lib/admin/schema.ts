export type Column = {
  name: string;
  type: string;
  pk?: boolean;
  fk?: string;
  nullable?: boolean;
  note?: string;
};

export type Table = {
  name: string;
  group: string;
  desc: string;
  rows: string;
  columns: Column[];
};

export const SCHEMA_GROUPS = [
  'الأساس', 'المنتجات والمخزون', 'المبيعات', 'العملاء',
  'المالية', 'الوثائق', 'الإشعارات', 'الذكاء الاصطناعي', 'التدقيق',
];

const ts: Column[] = [
  { name: 'created_at', type: 'timestamptz', note: 'default now()' },
  { name: 'updated_at', type: 'timestamptz', note: 'default now()' },
];

export const TABLES: Table[] = [
  /* ------------------------------ Core ------------------------------ */
  {
    name: 'users', group: 'الأساس', desc: 'كل من يستطيع تسجيل الدخول — ملاّك وموظفون وموظفو المنصة.', rows: '٢٩٬٤١٠',
    columns: [
      { name: 'id', type: 'uuid', pk: true },
      { name: 'phone', type: 'varchar(20)', note: 'unique · صيغة سعودية' },
      { name: 'email', type: 'varchar(255)', nullable: true, note: 'unique' },
      { name: 'name', type: 'varchar(120)' },
      { name: 'status', type: 'user_status', note: 'active | disabled | locked' },
      ...ts,
    ],
  },
  {
    name: 'businesses', group: 'الأساس', desc: 'المنشأة وهي الـ tenant الرئيسي لكل البيانات.', rows: '٤٬٨٢٠',
    columns: [
      { name: 'id', type: 'uuid', pk: true },
      { name: 'owner_id', type: 'uuid', fk: 'users.id' },
      { name: 'name', type: 'varchar(160)' },
      { name: 'legal_name', type: 'varchar(200)', nullable: true },
      { name: 'business_type', type: 'business_type', note: 'retail | restaurant | services | transport' },
      { name: 'category_id', type: 'uuid', fk: 'categories.id', nullable: true },
      { name: 'cr_number', type: 'varchar(10)', nullable: true, note: 'سجل تجاري' },
      { name: 'vat_number', type: 'varchar(15)', nullable: true, note: '١٥ رقماً' },
      { name: 'city', type: 'varchar(80)' },
      { name: 'district', type: 'varchar(80)', nullable: true },
      { name: 'address', type: 'text', nullable: true },
      { name: 'latitude', type: 'numeric(10,7)', nullable: true },
      { name: 'longitude', type: 'numeric(10,7)', nullable: true },
      { name: 'status', type: 'business_status', note: 'active | suspended | trial | pending' },
      ...ts,
    ],
  },
  {
    name: 'business_users', group: 'الأساس', desc: 'ربط متعدد-لمتعدد بين المستخدم والمنشأة مع دوره.', rows: '٣١٬٠٤٢',
    columns: [
      { name: 'id', type: 'uuid', pk: true },
      { name: 'business_id', type: 'uuid', fk: 'businesses.id' },
      { name: 'user_id', type: 'uuid', fk: 'users.id' },
      { name: 'role_id', type: 'uuid', fk: 'roles.id' },
      { name: 'status', type: 'member_status', note: 'active | invited | removed' },
      { name: 'created_at', type: 'timestamptz' },
    ],
  },
  {
    name: 'roles', group: 'الأساس', desc: 'الأدوار في نطاق المنصة أو المنشأة.', rows: '١٤',
    columns: [
      { name: 'id', type: 'uuid', pk: true },
      { name: 'name', type: 'varchar(60)', note: 'owner | cashier | super_admin' },
      { name: 'scope', type: 'role_scope', note: 'platform | business' },
    ],
  },
  {
    name: 'permissions', group: 'الأساس', desc: 'مفاتيح الصلاحيات بصيغة resource.action.', rows: '٤٢',
    columns: [
      { name: 'id', type: 'uuid', pk: true },
      { name: 'key', type: 'varchar(80)', note: 'unique · مثال: sales.refund' },
      { name: 'description', type: 'text' },
    ],
  },
  {
    name: 'role_permissions', group: 'الأساس', desc: 'مصفوفة RBAC — أي دور يملك أي صلاحية.', rows: '٢٨٤',
    columns: [
      { name: 'role_id', type: 'uuid', fk: 'roles.id', pk: true },
      { name: 'permission_id', type: 'uuid', fk: 'permissions.id', pk: true },
    ],
  },

  /* --------------------------- Products --------------------------- */
  {
    name: 'products', group: 'المنتجات والمخزون', desc: 'أصناف المنشأة مع التكلفة وسعر البيع.', rows: '١٬٤٢٤٬٨٠٢',
    columns: [
      { name: 'id', type: 'uuid', pk: true },
      { name: 'business_id', type: 'uuid', fk: 'businesses.id' },
      { name: 'category_id', type: 'uuid', fk: 'categories.id', nullable: true },
      { name: 'name', type: 'varchar(180)' },
      { name: 'sku', type: 'varchar(60)', nullable: true },
      { name: 'barcode', type: 'varchar(60)', nullable: true },
      { name: 'description', type: 'text', nullable: true },
      { name: 'cost_price', type: 'numeric(12,2)' },
      { name: 'selling_price', type: 'numeric(12,2)' },
      { name: 'tax_rate', type: 'numeric(5,2)', note: 'default 15.00' },
      { name: 'minimum_stock', type: 'integer', note: 'حد إعادة الطلب' },
      { name: 'status', type: 'product_status' },
      { name: 'created_at', type: 'timestamptz' },
    ],
  },
  {
    name: 'inventory', group: 'المنتجات والمخزون', desc: 'الكمية الحالية لكل منتج في كل مستودع.', rows: '٢٬١١٠٬٤٣٠',
    columns: [
      { name: 'id', type: 'uuid', pk: true },
      { name: 'business_id', type: 'uuid', fk: 'businesses.id' },
      { name: 'product_id', type: 'uuid', fk: 'products.id' },
      { name: 'warehouse_id', type: 'uuid', fk: 'warehouses.id' },
      { name: 'quantity', type: 'numeric(14,3)' },
      { name: 'reserved_quantity', type: 'numeric(14,3)', note: 'محجوز لطلبات قائمة' },
      { name: 'updated_at', type: 'timestamptz' },
    ],
  },
  {
    name: 'warehouses', group: 'المنتجات والمخزون', desc: 'الفروع والمستودعات.', rows: '٦٬٣٤٠',
    columns: [
      { name: 'id', type: 'uuid', pk: true },
      { name: 'business_id', type: 'uuid', fk: 'businesses.id' },
      { name: 'name', type: 'varchar(120)' },
      { name: 'address', type: 'text', nullable: true },
      { name: 'status', type: 'warehouse_status' },
    ],
  },
  {
    name: 'inventory_movements', group: 'المنتجات والمخزون', desc: 'سجل حركة المخزون — مصدر الحقيقة للكميات.', rows: '٨٬٤٢٠٬١١٢',
    columns: [
      { name: 'id', type: 'uuid', pk: true },
      { name: 'business_id', type: 'uuid', fk: 'businesses.id' },
      { name: 'product_id', type: 'uuid', fk: 'products.id' },
      { name: 'type', type: 'movement_type', note: 'in | out | adjust | transfer' },
      { name: 'quantity', type: 'numeric(14,3)' },
      { name: 'reference_type', type: 'varchar(40)', note: 'order | purchase | manual' },
      { name: 'reference_id', type: 'uuid', nullable: true },
      { name: 'created_at', type: 'timestamptz' },
    ],
  },

  /* ----------------------------- Sales ----------------------------- */
  {
    name: 'orders', group: 'المبيعات', desc: 'رأس الطلب مع الإجماليات وحالة الدفع.', rows: '١٢٨٬٩٤٠',
    columns: [
      { name: 'id', type: 'uuid', pk: true },
      { name: 'business_id', type: 'uuid', fk: 'businesses.id' },
      { name: 'customer_id', type: 'uuid', fk: 'customers.id', nullable: true },
      { name: 'order_number', type: 'varchar(30)', note: 'unique داخل المنشأة' },
      { name: 'status', type: 'order_status', note: 'draft | confirmed | preparing | delivered | cancelled' },
      { name: 'subtotal', type: 'numeric(12,2)' },
      { name: 'tax', type: 'numeric(12,2)' },
      { name: 'discount', type: 'numeric(12,2)' },
      { name: 'total', type: 'numeric(12,2)' },
      { name: 'payment_status', type: 'payment_status', note: 'unpaid | partial | paid | refunded' },
      { name: 'created_at', type: 'timestamptz' },
    ],
  },
  {
    name: 'order_items', group: 'المبيعات', desc: 'بنود الطلب مع السعر وقت البيع.', rows: '٤١٢٬٨٠٤',
    columns: [
      { name: 'id', type: 'uuid', pk: true },
      { name: 'order_id', type: 'uuid', fk: 'orders.id' },
      { name: 'product_id', type: 'uuid', fk: 'products.id' },
      { name: 'quantity', type: 'numeric(12,3)' },
      { name: 'unit_price', type: 'numeric(12,2)', note: 'مجمّد وقت البيع' },
      { name: 'discount', type: 'numeric(12,2)' },
      { name: 'tax', type: 'numeric(12,2)' },
      { name: 'total', type: 'numeric(12,2)' },
    ],
  },

  /* --------------------------- Customers --------------------------- */
  {
    name: 'customers', group: 'العملاء', desc: 'ملف العميل داخل كل منشأة.', rows: '٨٤٢٬١٠٤',
    columns: [
      { name: 'id', type: 'uuid', pk: true },
      { name: 'business_id', type: 'uuid', fk: 'businesses.id' },
      { name: 'name', type: 'varchar(160)' },
      { name: 'phone', type: 'varchar(20)', nullable: true },
      { name: 'email', type: 'varchar(255)', nullable: true },
      { name: 'address', type: 'text', nullable: true },
      { name: 'notes', type: 'text', nullable: true },
      { name: 'created_at', type: 'timestamptz' },
    ],
  },
  {
    name: 'customer_transactions', group: 'العملاء', desc: 'حركة رصيد العميل — مبيعات، دفعات، مرتجعات.', rows: '٢٬١٠٤٬٩٢٠',
    columns: [
      { name: 'id', type: 'uuid', pk: true },
      { name: 'business_id', type: 'uuid', fk: 'businesses.id' },
      { name: 'customer_id', type: 'uuid', fk: 'customers.id' },
      { name: 'type', type: 'txn_type', note: 'sale | payment | refund | credit' },
      { name: 'amount', type: 'numeric(12,2)' },
      { name: 'reference_type', type: 'varchar(40)' },
      { name: 'reference_id', type: 'uuid', nullable: true },
      { name: 'created_at', type: 'timestamptz' },
    ],
  },

  /* ---------------------------- Finance ---------------------------- */
  {
    name: 'invoices', group: 'المالية', desc: 'الفواتير الضريبية والمبسطة.', rows: '١١٤٬٢٠٢',
    columns: [
      { name: 'id', type: 'uuid', pk: true },
      { name: 'business_id', type: 'uuid', fk: 'businesses.id' },
      { name: 'customer_id', type: 'uuid', fk: 'customers.id', nullable: true },
      { name: 'invoice_number', type: 'varchar(30)' },
      { name: 'invoice_type', type: 'invoice_type', note: 'standard | simplified' },
      { name: 'status', type: 'invoice_status', note: 'draft | issued | paid | void' },
      { name: 'subtotal', type: 'numeric(12,2)' },
      { name: 'tax', type: 'numeric(12,2)' },
      { name: 'total', type: 'numeric(12,2)' },
      { name: 'currency', type: 'char(3)', note: 'default SAR' },
      { name: 'issued_at', type: 'timestamptz' },
      { name: 'due_at', type: 'timestamptz', nullable: true },
    ],
  },
  {
    name: 'invoice_items', group: 'المالية', desc: 'بنود الفاتورة كما تُطبع.', rows: '٣٨٩٬٤٤٠',
    columns: [
      { name: 'id', type: 'uuid', pk: true },
      { name: 'invoice_id', type: 'uuid', fk: 'invoices.id' },
      { name: 'description', type: 'varchar(240)' },
      { name: 'quantity', type: 'numeric(12,3)' },
      { name: 'unit_price', type: 'numeric(12,2)' },
      { name: 'tax_rate', type: 'numeric(5,2)' },
      { name: 'total', type: 'numeric(12,2)' },
    ],
  },
  {
    name: 'payments', group: 'المالية', desc: 'المدفوعات المستلمة مقابل الفواتير.', rows: '٩٨٬٣١٢',
    columns: [
      { name: 'id', type: 'uuid', pk: true },
      { name: 'business_id', type: 'uuid', fk: 'businesses.id' },
      { name: 'customer_id', type: 'uuid', fk: 'customers.id', nullable: true },
      { name: 'invoice_id', type: 'uuid', fk: 'invoices.id', nullable: true },
      { name: 'amount', type: 'numeric(12,2)' },
      { name: 'method', type: 'payment_method', note: 'cash | mada | transfer | credit' },
      { name: 'status', type: 'payment_state' },
      { name: 'transaction_reference', type: 'varchar(80)', nullable: true },
      { name: 'paid_at', type: 'timestamptz' },
    ],
  },
  {
    name: 'expenses', group: 'المالية', desc: 'مصروفات المنشأة مصنّفة.', rows: '٤٢١٬٨٠٤',
    columns: [
      { name: 'id', type: 'uuid', pk: true },
      { name: 'business_id', type: 'uuid', fk: 'businesses.id' },
      { name: 'category_id', type: 'uuid', fk: 'categories.id' },
      { name: 'amount', type: 'numeric(12,2)' },
      { name: 'description', type: 'text', nullable: true },
      { name: 'vendor', type: 'varchar(160)', nullable: true },
      { name: 'expense_date', type: 'date' },
      { name: 'created_at', type: 'timestamptz' },
    ],
  },

  /* --------------------------- Documents --------------------------- */
  {
    name: 'documents', group: 'الوثائق', desc: 'خزنة الوثائق مع تاريخ الانتهاء — polymorphic owner.', rows: '١٤٦٬٢٢٠',
    columns: [
      { name: 'id', type: 'uuid', pk: true },
      { name: 'business_id', type: 'uuid', fk: 'businesses.id' },
      { name: 'owner_type', type: 'varchar(40)', note: 'business | employee | vehicle' },
      { name: 'owner_id', type: 'uuid' },
      { name: 'document_type', type: 'varchar(60)', note: 'license | contract | insurance' },
      { name: 'file_url', type: 'text', note: 'تخزين مشفّر داخل المملكة' },
      { name: 'issue_date', type: 'date', nullable: true },
      { name: 'expiry_date', type: 'date', nullable: true, note: 'مفهرس للتنبيهات' },
      { name: 'status', type: 'document_status', note: 'valid | expiring | expired' },
      { name: 'created_at', type: 'timestamptz' },
    ],
  },
  {
    name: 'document_reminders', group: 'الوثائق', desc: 'سلم التذكير ٣٠/١٤/٧/١ يوم.', rows: '٥٨٤٬٨٨٠',
    columns: [
      { name: 'id', type: 'uuid', pk: true },
      { name: 'document_id', type: 'uuid', fk: 'documents.id' },
      { name: 'remind_at', type: 'timestamptz' },
      { name: 'channel', type: 'notify_channel', note: 'in_app | email | sms | whatsapp | push' },
      { name: 'status', type: 'reminder_status', note: 'pending | sent | failed' },
      { name: 'sent_at', type: 'timestamptz', nullable: true },
    ],
  },

  /* ------------------------- Notifications ------------------------- */
  {
    name: 'notifications', group: 'الإشعارات', desc: 'إشعارات المستخدم داخل التطبيق.', rows: '٣٬٤١٢٬٦٠٤',
    columns: [
      { name: 'id', type: 'uuid', pk: true },
      { name: 'user_id', type: 'uuid', fk: 'users.id' },
      { name: 'business_id', type: 'uuid', fk: 'businesses.id', nullable: true },
      { name: 'type', type: 'varchar(60)' },
      { name: 'title', type: 'varchar(180)' },
      { name: 'body', type: 'text' },
      { name: 'priority', type: 'notify_priority', note: 'low | normal | high | critical' },
      { name: 'read_at', type: 'timestamptz', nullable: true },
      { name: 'created_at', type: 'timestamptz' },
    ],
  },
  {
    name: 'notification_preferences', group: 'الإشعارات', desc: 'تفضيلات القنوات لكل نوع حدث.', rows: '١٤٧٬٠٥٠',
    columns: [
      { name: 'id', type: 'uuid', pk: true },
      { name: 'user_id', type: 'uuid', fk: 'users.id' },
      { name: 'channel', type: 'notify_channel' },
      { name: 'event_type', type: 'varchar(60)' },
      { name: 'enabled', type: 'boolean', note: 'default true' },
    ],
  },

  /* ------------------------------- AI ------------------------------- */
  {
    name: 'ai_conversations', group: 'الذكاء الاصطناعي', desc: 'محادثات مدير الأعمال الذكي.', rows: '٢٤٨٬٣١٠',
    columns: [
      { name: 'id', type: 'uuid', pk: true },
      { name: 'business_id', type: 'uuid', fk: 'businesses.id' },
      { name: 'user_id', type: 'uuid', fk: 'users.id' },
      { name: 'title', type: 'varchar(180)', nullable: true },
      { name: 'created_at', type: 'timestamptz' },
    ],
  },
  {
    name: 'ai_messages', group: 'الذكاء الاصطناعي', desc: 'رسائل المحادثة بأدوارها.', rows: '١٬٩٤٢٬٨٠٠',
    columns: [
      { name: 'id', type: 'uuid', pk: true },
      { name: 'conversation_id', type: 'uuid', fk: 'ai_conversations.id' },
      { name: 'role', type: 'ai_role', note: 'system | user | assistant | tool' },
      { name: 'content', type: 'text' },
      { name: 'model', type: 'varchar(60)' },
      { name: 'created_at', type: 'timestamptz' },
    ],
  },
  {
    name: 'ai_tool_calls', group: 'الذكاء الاصطناعي', desc: 'استدعاءات الأدوات ونتائجها للتدقيق.', rows: '٨١٠٬٤٢٠',
    columns: [
      { name: 'id', type: 'uuid', pk: true },
      { name: 'message_id', type: 'uuid', fk: 'ai_messages.id' },
      { name: 'tool_name', type: 'varchar(80)' },
      { name: 'arguments_json', type: 'jsonb' },
      { name: 'result_json', type: 'jsonb', nullable: true },
      { name: 'status', type: 'tool_status', note: 'ok | error | timeout' },
      { name: 'created_at', type: 'timestamptz' },
    ],
  },
  {
    name: 'ai_usage', group: 'الذكاء الاصطناعي', desc: 'عدّاد التوكنز والتكلفة للفوترة.', rows: '١٨٦٬٤٠٠',
    columns: [
      { name: 'id', type: 'uuid', pk: true },
      { name: 'business_id', type: 'uuid', fk: 'businesses.id' },
      { name: 'user_id', type: 'uuid', fk: 'users.id' },
      { name: 'model', type: 'varchar(60)' },
      { name: 'input_tokens', type: 'integer' },
      { name: 'output_tokens', type: 'integer' },
      { name: 'cost', type: 'numeric(10,4)' },
      { name: 'created_at', type: 'timestamptz' },
    ],
  },

  /* ----------------------------- Audit ----------------------------- */
  {
    name: 'audit_logs', group: 'التدقيق', desc: 'إلزامي — من غيّر ماذا ومتى ومن أين.', rows: '٩٬٣١٢٬٤٠٤',
    columns: [
      { name: 'id', type: 'uuid', pk: true },
      { name: 'business_id', type: 'uuid', fk: 'businesses.id', nullable: true },
      { name: 'user_id', type: 'uuid', fk: 'users.id' },
      { name: 'action', type: 'varchar(40)', note: 'create | update | delete | suspend' },
      { name: 'resource_type', type: 'varchar(60)' },
      { name: 'resource_id', type: 'varchar(80)' },
      { name: 'old_data', type: 'jsonb', nullable: true },
      { name: 'new_data', type: 'jsonb', nullable: true },
      { name: 'ip_address', type: 'inet' },
      { name: 'user_agent', type: 'text' },
      { name: 'created_at', type: 'timestamptz' },
    ],
  },
];

/** Emits PostgreSQL DDL for a table definition. */
export function toDDL(t: Table): string {
  const pks = t.columns.filter((c) => c.pk);
  const cols = t.columns.map((c) => {
    const bits = [`  ${c.name.padEnd(24)}${c.type}`];
    if (c.pk && pks.length === 1) bits.push('PRIMARY KEY');
    if (!c.nullable && !c.pk) bits.push('NOT NULL');
    if (c.fk) {
      const [table, col] = c.fk.split('.');
      bits.push(`REFERENCES ${table}(${col}) ON DELETE CASCADE`);
    }
    return bits.join(' ');
  });
  if (pks.length > 1) cols.push(`  PRIMARY KEY (${pks.map((c) => c.name).join(', ')})`);
  const idx = t.columns.some((c) => c.name === 'business_id')
    ? `\n\nCREATE INDEX idx_${t.name}_business ON ${t.name}(business_id);`
    : '';
  return `CREATE TABLE ${t.name} (\n${cols.join(',\n')}\n);${idx}`;
}
