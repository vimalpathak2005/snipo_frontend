import { Routes, Route } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { DashboardHome } from '@/components/dashboard/DashboardHome';
import { LinksManager } from '@/components/links/LinksManager';
import { PagesList } from '@/components/pages/PagesList';
import { TemplatesPage } from '@/components/templates/TemplatesPage';
import { PageEditor } from '@/components/pages/PageEditor';
import { CreatePageFlow } from '@/components/pages/CreatePageFlow';
import { AnalyticsDashboard } from '@/components/analytics/AnalyticsDashboard';
import { QRCodesManager } from '@/components/qrcodes/QRCodesManager';
import { SettingsPage } from '@/components/settings/SettingsPage';
import { DocumentationPage } from '@/components/docs/DocumentationPage';

export function DashboardRoutes() {
  return (
    <Routes>
      <Route path="/" element={<DashboardLayout />}>
        <Route index element={<DashboardHome />} />
        <Route path="links" element={<LinksManager />} />
        <Route path="pages" element={<PagesList />} />
        <Route path="pages/create" element={<CreatePageFlow />} />
        <Route path="pages/:id/edit" element={<PageEditor />} />
        <Route path="templates" element={<TemplatesPage />} />
        <Route path="analytics" element={<AnalyticsDashboard />} />
        <Route path="qr-codes" element={<QRCodesManager />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route path="docs" element={<DocumentationPage />} />
      </Route>
    </Routes>
  );
}