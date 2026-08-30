import { Button } from '../components/ui';

export default function NotFound() {
  return (
    <section className="grid min-h-[70vh] place-items-center bg-ink px-5 pt-24 text-center">
      <div>
        <p className="font-display text-6xl font-bold text-accent">٤٠٤</p>
        <h1 className="mt-4 text-2xl font-semibold text-sand">الصفحة غير موجودة</h1>
        <p className="mt-3 text-sand/60">ربما تم نقل الرابط أو أنه لم يعد متاحاً.</p>
        <div className="mt-8 flex justify-center gap-3">
          <Button to="/" variant="gold">العودة للرئيسية</Button>
          <Button to="/help" variant="ghost">مركز المساعدة</Button>
        </div>
      </div>
    </section>
  );
}
