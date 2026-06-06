import { ReactNode } from 'react';
import Sidebar from './Sidebar';
import TopNav from './TopNav';

interface Props {
  children: ReactNode;
}

export default function DashboardLayout({
  children,
}: Props) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      <TopNav />

      <main className="ml-60 pt-16">
        {children}
      </main>
    </div>
  );
}