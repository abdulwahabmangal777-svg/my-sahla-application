import { useEffect, useState } from 'react';
import AdminShell from '../components/admin/AdminShell';
import type { AdminSection } from '../lib/admin/nav';
import Overview from '../components/admin/sections/Overview';
import BusinessesSection from '../components/admin/sections/Businesses';
import { UsersSection, BillingSection } from '../components/admin/sections/UsersBilling';
import { MarketplaceSection, SupportSection, AiSection } from '../components/admin/sections/MarketSupportAi';
import { SystemSection, RbacSection } from '../components/admin/sections/SystemRbac';
import { DatabaseSection, ApiSection, AuditSection } from '../components/admin/sections/DatabaseApi';
import { PLATFORM_ROLES } from '../lib/admin/rbac';

const ROLE_KEY = 'sahla.admin.role';

export default function Admin() {
  const [section, setSection] = useState<AdminSection>('overview');
  const [role, setRole] = useState<string>(() => {
    try { return localStorage.getItem(ROLE_KEY) ?? 'super_admin'; } catch { return 'super_admin'; }
  });

  useEffect(() => {
    try { localStorage.setItem(ROLE_KEY, role); } catch { /* storage unavailable */ }
  }, [role]);

  useEffect(() => { window.scrollTo(0, 0); }, [section]);

  const roleName = PLATFORM_ROLES.find((r) => r.id === role)?.ar ?? 'مدير عام';

  return (
    <AdminShell section={section} onSection={setSection} role={role} onRole={setRole}>
      {section === 'overview' && <Overview roleName={roleName} />}
      {section === 'businesses' && <BusinessesSection role={role} />}
      {section === 'users' && <UsersSection role={role} />}
      {section === 'billing' && <BillingSection role={role} />}
      {section === 'marketplace' && <MarketplaceSection />}
      {section === 'support' && <SupportSection />}
      {section === 'ai' && <AiSection />}
      {section === 'system' && <SystemSection />}
      {section === 'rbac' && <RbacSection />}
      {section === 'database' && <DatabaseSection />}
      {section === 'api' && <ApiSection />}
      {section === 'audit' && <AuditSection />}
    </AdminShell>
  );
}
