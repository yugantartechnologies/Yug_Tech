import React, { useState, useCallback, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Loader2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { apiFetch } from '../../lib/api';
import { AdminLayout, type AdminTabKey } from './AdminLayout';
import { DashboardTab } from './DashboardTab';
import { InquiriesTab } from './InquiriesTab';
import { ServicesTab } from './ServicesTab';
import { CoursesTab } from './CoursesTab';
import { InternshipsTab } from './InternshipsTab';
import { ClientsTab } from './ClientsTab';
import { BlogsTab } from './BlogsTab';
import { ContentTab } from './ContentTab';
import { SeoTab } from './SeoTab';
import { UsersTab } from './UsersTab';

export const AdminDashboardPage: React.FC = () => {
  const { user, loading } = useAuth();
  const [activeTab, setActiveTab] = useState<AdminTabKey>('dashboard');
  const [newInquiriesCount, setNewInquiriesCount] = useState(0);

  const handleCountUpdate = useCallback((n: number) => setNewInquiriesCount(n), []);

  useEffect(() => {
    if (!user) return;
    const syncCount = () => {
      apiFetch<{ newInquiries: number }>('/api/admin/inquiries/summary')
        .then((res) => setNewInquiriesCount(res.newInquiries))
        .catch(() => {});
    };
    syncCount();
    const id = window.setInterval(syncCount, 20000);
    return () => window.clearInterval(id);
  }, [user]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <Loader2 className="w-6 h-6 animate-spin text-accent" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/admin/login" replace />;
  }

  return (
    <>
      <Helmet>
        <title>Admin Panel | Yugantar Technologies</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <AdminLayout
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        newInquiriesCount={newInquiriesCount}
      >
        {activeTab === 'dashboard' && (
          <DashboardTab onNavigate={setActiveTab} onCountUpdate={handleCountUpdate} />
        )}
        {activeTab === 'inquiries' && <InquiriesTab onCountUpdate={handleCountUpdate} />}
        {activeTab === 'services' && <ServicesTab />}
        {activeTab === 'courses' && <CoursesTab />}
        {activeTab === 'internships' && <InternshipsTab />}
        {activeTab === 'clients' && <ClientsTab />}
        {activeTab === 'blogs' && <BlogsTab />}
        {activeTab === 'content' && <ContentTab />}
        {activeTab === 'seo' && <SeoTab />}
        {activeTab === 'users' && <UsersTab />}
      </AdminLayout>
    </>
  );
};
