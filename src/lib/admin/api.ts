export type Method = 'GET' | 'POST' | 'PATCH' | 'DELETE';

export type Param = { name: string; in: 'path' | 'query' | 'body'; type: string; required?: boolean; note?: string };

export type Endpoint = {
  method: Method;
  path: string;
  summary: string;
  group: string;
  auth: 'public' | 'bearer';
  scope?: string;
  params?: Param[];
  sample: string;
};

export const API_BASE = '/api/v1';

export const METHOD_TONE: Record<Method, string> = {
  GET: 'text-adm-cyan border-adm-cyan/40 bg-adm-cyan/10',
  POST: 'text-adm-green border-adm-green/40 bg-adm-green/10',
  PATCH: 'text-adm-amber border-adm-amber/40 bg-adm-amber/10',
  DELETE: 'text-adm-red border-adm-red/40 bg-adm-red/10',
};

export const API_GROUPS = ['المصادقة', 'المنشآت', 'المنتجات', 'المخزون'];

export const ENDPOINTS: Endpoint[] = [
  /* ---------------------------- Auth ---------------------------- */
  {
    method: 'POST', path: '/auth/register', group: 'المصادقة', auth: 'public',
    summary: 'إنشاء حساب جديد وإرسال رمز التحقق.',
    params: [
      { name: 'phone', in: 'body', type: 'string', required: true, note: 'صيغة 05XXXXXXXX' },
      { name: 'name', in: 'body', type: 'string', required: true },
      { name: 'email', in: 'body', type: 'string' },
    ],
    sample: `{
  "user_id": "8f14e45f-ceea-467a-9f9b-2c1a1b3d4e5f",
  "otp_sent": true,
  "expires_in": 300
}`,
  },
  {
    method: 'POST', path: '/auth/login', group: 'المصادقة', auth: 'public',
    summary: 'تسجيل الدخول بالجوال/البريد وكلمة المرور.',
    params: [
      { name: 'identifier', in: 'body', type: 'string', required: true },
      { name: 'password', in: 'body', type: 'string', required: true },
    ],
    sample: `{
  "access_token": "eyJhbGciOiJIUzI1NiIs...",
  "refresh_token": "def50200a1b2c3...",
  "expires_in": 900,
  "token_type": "Bearer"
}`,
  },
  {
    method: 'POST', path: '/auth/verify-otp', group: 'المصادقة', auth: 'public',
    summary: 'التحقق من رمز OTP وإصدار الجلسة.',
    params: [
      { name: 'user_id', in: 'body', type: 'uuid', required: true },
      { name: 'code', in: 'body', type: 'string', required: true, note: '٤ أرقام' },
    ],
    sample: `{
  "verified": true,
  "access_token": "eyJhbGciOiJIUzI1NiIs...",
  "refresh_token": "def50200a1b2c3..."
}`,
  },
  {
    method: 'POST', path: '/auth/refresh', group: 'المصادقة', auth: 'public',
    summary: 'تجديد رمز الوصول باستخدام refresh token.',
    params: [{ name: 'refresh_token', in: 'body', type: 'string', required: true }],
    sample: `{
  "access_token": "eyJhbGciOiJIUzI1NiIs...",
  "expires_in": 900
}`,
  },
  {
    method: 'POST', path: '/auth/logout', group: 'المصادقة', auth: 'bearer',
    summary: 'إنهاء الجلسة وإبطال رمز التحديث.',
    sample: `{ "revoked": true }`,
  },

  /* -------------------------- Businesses -------------------------- */
  {
    method: 'GET', path: '/businesses', group: 'المنشآت', auth: 'bearer', scope: 'businesses.view',
    summary: 'قائمة المنشآت التي ينتمي إليها المستخدم.',
    params: [
      { name: 'page', in: 'query', type: 'integer', note: 'default 1' },
      { name: 'per_page', in: 'query', type: 'integer', note: 'default 25 · max 100' },
      { name: 'status', in: 'query', type: 'string', note: 'active | suspended | trial' },
    ],
    sample: `{
  "data": [
    {
      "id": "b1f2...",
      "name": "مطعم نجد الأصيل",
      "business_type": "restaurant",
      "city": "الرياض",
      "status": "active"
    }
  ],
  "meta": { "page": 1, "per_page": 25, "total": 3 }
}`,
  },
  {
    method: 'POST', path: '/businesses', group: 'المنشآت', auth: 'bearer', scope: 'businesses.create',
    summary: 'تسجيل منشأة جديدة.',
    params: [
      { name: 'name', in: 'body', type: 'string', required: true },
      { name: 'business_type', in: 'body', type: 'enum', required: true },
      { name: 'city', in: 'body', type: 'string', required: true },
      { name: 'cr_number', in: 'body', type: 'string', note: '١٠ أرقام' },
      { name: 'vat_number', in: 'body', type: 'string', note: '١٥ رقماً' },
    ],
    sample: `{
  "id": "b1f2e3d4-...",
  "name": "مطعم نجد الأصيل",
  "status": "trial",
  "created_at": "2025-08-29T17:42:11Z"
}`,
  },
  {
    method: 'GET', path: '/businesses/:id', group: 'المنشآت', auth: 'bearer', scope: 'businesses.view',
    summary: 'تفاصيل منشأة واحدة.',
    params: [{ name: 'id', in: 'path', type: 'uuid', required: true }],
    sample: `{
  "id": "b1f2e3d4-...",
  "name": "مطعم نجد الأصيل",
  "legal_name": "مؤسسة نجد للمأكولات",
  "cr_number": "1010774411",
  "vat_number": "300012345600003",
  "city": "الرياض",
  "district": "الملقا",
  "status": "active"
}`,
  },
  {
    method: 'PATCH', path: '/businesses/:id', group: 'المنشآت', auth: 'bearer', scope: 'businesses.update',
    summary: 'تحديث بيانات المنشأة جزئياً.',
    params: [
      { name: 'id', in: 'path', type: 'uuid', required: true },
      { name: 'name', in: 'body', type: 'string' },
      { name: 'address', in: 'body', type: 'string' },
    ],
    sample: `{
  "id": "b1f2e3d4-...",
  "name": "مطعم نجد الأصيل — الملقا",
  "updated_at": "2025-08-29T17:44:02Z"
}`,
  },
  {
    method: 'DELETE', path: '/businesses/:id', group: 'المنشآت', auth: 'bearer', scope: 'businesses.delete',
    summary: 'حذف ناعم للمنشأة (soft delete) مع الاحتفاظ بسجل التدقيق.',
    params: [{ name: 'id', in: 'path', type: 'uuid', required: true }],
    sample: `{ "deleted": true, "retention_days": 30 }`,
  },

  /* --------------------------- Products --------------------------- */
  {
    method: 'GET', path: '/products', group: 'المنتجات', auth: 'bearer', scope: 'inventory.view',
    summary: 'قائمة المنتجات مع البحث والترشيح.',
    params: [
      { name: 'business_id', in: 'query', type: 'uuid', required: true },
      { name: 'q', in: 'query', type: 'string', note: 'بحث بالاسم أو الباركود' },
      { name: 'low_stock', in: 'query', type: 'boolean', note: 'تحت حد الطلب فقط' },
    ],
    sample: `{
  "data": [
    {
      "id": "p9a8...",
      "name": "أرز بسمتي ٥كج",
      "sku": "RC-005",
      "selling_price": 42.00,
      "quantity": 4,
      "minimum_stock": 12
    }
  ],
  "meta": { "total": 312 }
}`,
  },
  {
    method: 'POST', path: '/products', group: 'المنتجات', auth: 'bearer', scope: 'inventory.adjust',
    summary: 'إضافة منتج جديد.',
    params: [
      { name: 'business_id', in: 'body', type: 'uuid', required: true },
      { name: 'name', in: 'body', type: 'string', required: true },
      { name: 'selling_price', in: 'body', type: 'number', required: true },
      { name: 'cost_price', in: 'body', type: 'number' },
      { name: 'tax_rate', in: 'body', type: 'number', note: 'default 15' },
    ],
    sample: `{
  "id": "p9a8b7c6-...",
  "name": "أرز بسمتي ٥كج",
  "sku": "RC-005",
  "created_at": "2025-08-29T17:45:00Z"
}`,
  },
  {
    method: 'GET', path: '/products/:id', group: 'المنتجات', auth: 'bearer', scope: 'inventory.view',
    summary: 'تفاصيل منتج مع رصيده في كل مستودع.',
    params: [{ name: 'id', in: 'path', type: 'uuid', required: true }],
    sample: `{
  "id": "p9a8...",
  "name": "أرز بسمتي ٥كج",
  "cost_price": 28.00,
  "selling_price": 42.00,
  "stock": [
    { "warehouse_id": "w1...", "quantity": 4, "reserved_quantity": 0 }
  ]
}`,
  },
  {
    method: 'PATCH', path: '/products/:id', group: 'المنتجات', auth: 'bearer', scope: 'inventory.adjust',
    summary: 'تحديث بيانات المنتج أو سعره.',
    params: [
      { name: 'id', in: 'path', type: 'uuid', required: true },
      { name: 'selling_price', in: 'body', type: 'number' },
      { name: 'minimum_stock', in: 'body', type: 'integer' },
    ],
    sample: `{
  "id": "p9a8...",
  "selling_price": 45.00,
  "updated_at": "2025-08-29T17:46:30Z"
}`,
  },
  {
    method: 'DELETE', path: '/products/:id', group: 'المنتجات', auth: 'bearer', scope: 'inventory.adjust',
    summary: 'أرشفة المنتج — لا يُحذف إن كان مرتبطاً بطلبات.',
    params: [{ name: 'id', in: 'path', type: 'uuid', required: true }],
    sample: `{ "archived": true, "linked_orders": 148 }`,
  },

  /* --------------------------- Inventory --------------------------- */
  {
    method: 'GET', path: '/inventory', group: 'المخزون', auth: 'bearer', scope: 'inventory.view',
    summary: 'أرصدة المخزون الحالية لكل مستودع.',
    params: [
      { name: 'business_id', in: 'query', type: 'uuid', required: true },
      { name: 'warehouse_id', in: 'query', type: 'uuid' },
    ],
    sample: `{
  "data": [
    {
      "product_id": "p9a8...",
      "product_name": "أرز بسمتي ٥كج",
      "warehouse_id": "w1...",
      "quantity": 4,
      "reserved_quantity": 0,
      "available": 4
    }
  ]
}`,
  },
  {
    method: 'POST', path: '/inventory/adjust', group: 'المخزون', auth: 'bearer', scope: 'inventory.adjust',
    summary: 'تسوية كمية صنف مع تسجيل حركة في inventory_movements.',
    params: [
      { name: 'product_id', in: 'body', type: 'uuid', required: true },
      { name: 'warehouse_id', in: 'body', type: 'uuid', required: true },
      { name: 'quantity', in: 'body', type: 'number', required: true, note: 'موجب أو سالب' },
      { name: 'reason', in: 'body', type: 'string', note: 'جرد | تلف | هدر' },
    ],
    sample: `{
  "movement_id": "mv7f...",
  "type": "adjust",
  "quantity": -3,
  "new_quantity": 1
}`,
  },
  {
    method: 'POST', path: '/inventory/transfer', group: 'المخزون', auth: 'bearer', scope: 'inventory.transfer',
    summary: 'نقل كمية بين مستودعين (حركتان مرتبطتان).',
    params: [
      { name: 'product_id', in: 'body', type: 'uuid', required: true },
      { name: 'from_warehouse_id', in: 'body', type: 'uuid', required: true },
      { name: 'to_warehouse_id', in: 'body', type: 'uuid', required: true },
      { name: 'quantity', in: 'body', type: 'number', required: true },
    ],
    sample: `{
  "transfer_id": "tr3c...",
  "out_movement": "mv7f...",
  "in_movement": "mv7g...",
  "quantity": 10
}`,
  },
  {
    method: 'GET', path: '/inventory/movements', group: 'المخزون', auth: 'bearer', scope: 'inventory.view',
    summary: 'سجل حركة المخزون — مصدر الحقيقة للكميات.',
    params: [
      { name: 'business_id', in: 'query', type: 'uuid', required: true },
      { name: 'product_id', in: 'query', type: 'uuid' },
      { name: 'type', in: 'query', type: 'string', note: 'in | out | adjust | transfer' },
      { name: 'from', in: 'query', type: 'date' },
    ],
    sample: `{
  "data": [
    {
      "id": "mv7f...",
      "type": "out",
      "quantity": 2,
      "reference_type": "order",
      "reference_id": "o12...",
      "created_at": "2025-08-29T12:42:00Z"
    }
  ],
  "meta": { "total": 8420 }
}`,
  },
];

export const ERROR_CODES = [
  { code: '400', name: 'bad_request', desc: 'حقول ناقصة أو صيغة غير صحيحة.' },
  { code: '401', name: 'unauthorized', desc: 'رمز وصول مفقود أو منتهٍ.' },
  { code: '403', name: 'forbidden', desc: 'الدور لا يملك الصلاحية المطلوبة (RBAC).' },
  { code: '404', name: 'not_found', desc: 'المورد غير موجود أو خارج نطاق المنشأة.' },
  { code: '409', name: 'conflict', desc: 'تعارض — مثل رقم سجل تجاري مكرر.' },
  { code: '422', name: 'unprocessable', desc: 'فشل تحقق الأعمال (مثل كمية أكبر من الرصيد).' },
  { code: '429', name: 'rate_limited', desc: 'تجاوز الحد — ١٢٠٠ طلب/دقيقة لكل منشأة.' },
  { code: '500', name: 'server_error', desc: 'خطأ داخلي — يُسجَّل مع معرّف التتبع.' },
];
