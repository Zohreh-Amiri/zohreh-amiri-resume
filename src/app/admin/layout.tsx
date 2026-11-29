import React from 'react';
import AdminNav from '@/components/AdminNav';
import { getCurrentAdminUser } from '@/lib/auth';

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentAdminUser();

  return (
    <div className="min-h-screen bg-[#070C18] text-[#F8FAFC] flex flex-col md:flex-row">
      {user && (
        <AdminNav
          user={{
            name: user.name,
            email: user.email,
            role: user.role,
          }}
        />
      )}
      <main className="flex-1 p-6 sm:p-10 overflow-y-auto max-w-7xl">
        {children}
      </main>
    </div>
  );
}
