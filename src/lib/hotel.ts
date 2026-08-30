export type RoomType = { id: string; name: string; beds: string; rate: number; total: number; occupied: number };

export const ROOM_TYPES: RoomType[] = [
  { id: 'RT-1', name: 'غرفة مفردة', beds: 'سرير واحد', rate: 320, total: 14, occupied: 11 },
  { id: 'RT-2', name: 'غرفة مزدوجة', beds: 'سريران', rate: 460, total: 18, occupied: 16 },
  { id: 'RT-3', name: 'جناح عائلي', beds: 'غرفتان + صالة', rate: 890, total: 8, occupied: 6 },
  { id: 'RT-4', name: 'جناح تنفيذي', beds: 'ماستر + مكتب', rate: 1450, total: 4, occupied: 2 },
];

export type Room = { no: string; type: string; state: 'مشغولة' | 'متاحة' | 'تنظيف' | 'صيانة'; guest?: string; out?: string };

export const ROOMS: Room[] = [
  { no: '١٠١', type: 'مفردة', state: 'مشغولة', guest: 'سعد القحطاني', out: 'غداً' },
  { no: '١٠٢', type: 'مفردة', state: 'متاحة' },
  { no: '١٠٣', type: 'مزدوجة', state: 'مشغولة', guest: 'عائلة الحربي', out: '٣ سبتمبر' },
  { no: '١٠٤', type: 'مزدوجة', state: 'تنظيف' },
  { no: '٢٠١', type: 'جناح عائلي', state: 'مشغولة', guest: 'أ.خالد الدوسري', out: '٢ سبتمبر' },
  { no: '٢٠٢', type: 'جناح عائلي', state: 'صيانة' },
  { no: '٢٠٣', type: 'مزدوجة', state: 'متاحة' },
  { no: '٣٠١', type: 'جناح تنفيذي', state: 'مشغولة', guest: 'مؤسسة الواحة', out: '٥ سبتمبر' },
  { no: '٣٠٢', type: 'جناح تنفيذي', state: 'متاحة' },
  { no: '٣٠٣', type: 'مفردة', state: 'تنظيف' },
];

export type Booking = {
  ref: string; guest: string; phone: string; room: string; nights: number;
  from: string; to: string; total: number; channel: 'مباشر' | 'منصة حجز' | 'شركات';
  state: 'مؤكد' | 'وصل' | 'غادر' | 'ملغي';
};

export const BOOKINGS: Booking[] = [
  { ref: 'BK-8801', guest: 'أ.خالد الدوسري', phone: '0501122334', room: '٢٠١', nights: 3, from: '٣٠ أغسطس', to: '٢ سبتمبر', total: 2670, channel: 'مباشر', state: 'وصل' },
  { ref: 'BK-8802', guest: 'عائلة الحربي', phone: '0543456789', room: '١٠٣', nights: 4, from: '٢٩ أغسطس', to: '٣ سبتمبر', total: 1840, channel: 'منصة حجز', state: 'وصل' },
  { ref: 'BK-8803', guest: 'مؤسسة الواحة', phone: '0553311220', room: '٣٠١', nights: 6, from: '٢٨ أغسطس', to: '٥ سبتمبر', total: 8700, channel: 'شركات', state: 'وصل' },
  { ref: 'BK-8804', guest: 'نورة الشمري', phone: '0555667788', room: '٢٠٣', nights: 2, from: '٣١ أغسطس', to: '٢ سبتمبر', total: 920, channel: 'منصة حجز', state: 'مؤكد' },
  { ref: 'BK-8805', guest: 'سعد القحطاني', phone: '0544332211', room: '١٠١', nights: 1, from: '٣١ أغسطس', to: '١ سبتمبر', total: 320, channel: 'مباشر', state: 'وصل' },
];

export type Housekeeping = { room: string; task: string; assignee: string; state: 'بانتظار' | 'جارٍ' | 'مكتمل'; priority: 'عادي' | 'عاجل' };

export const HOUSEKEEPING: Housekeeping[] = [
  { room: '١٠٤', task: 'تنظيف بعد المغادرة', assignee: 'فريق أ', state: 'جارٍ', priority: 'عاجل' },
  { room: '٣٠٣', task: 'تجهيز للوصول', assignee: 'فريق ب', state: 'بانتظار', priority: 'عاجل' },
  { room: '١٠١', task: 'تغيير مفارش', assignee: 'فريق أ', state: 'مكتمل', priority: 'عادي' },
  { room: '٢٠١', task: 'خدمة يومية', assignee: 'فريق ج', state: 'بانتظار', priority: 'عادي' },
];

export type MaintenanceTicket = { room: string; issue: string; reported: string; state: 'مفتوح' | 'قيد الإصلاح' | 'مغلق' };

export const MAINTENANCE: MaintenanceTicket[] = [
  { room: '٢٠٢', issue: 'تسريب في دورة المياه', reported: 'قبل ٢ يوم', state: 'قيد الإصلاح' },
  { room: '١٠٤', issue: 'مكيف لا يبرد بشكل كافٍ', reported: 'اليوم', state: 'مفتوح' },
  { room: '٣٠٢', issue: 'استبدال إضاءة المدخل', reported: 'قبل ٤ أيام', state: 'مغلق' },
];

export const HOTEL_KPIS = {
  occupancy: 79,
  adr: 612,
  revpar: 483,
  arrivals: 7,
  departures: 5,
  inHouse: 35,
};
