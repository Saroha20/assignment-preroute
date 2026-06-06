import {
  LayoutDashboard,
  ClipboardEdit,
  ClipboardList,
  BookOpen,
  Users,
  Building2,
  Package,
  HelpCircle,
  UserCheck,
  MessageSquare,
  Bell,
  Settings,
} from 'lucide-react';

import { clsx } from 'clsx';

import loginLogo from '@/assets/login.svg';

interface NavItem {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  {
    icon: <LayoutDashboard size={20} />,
    label: 'Dashboard',
  },
  {
    icon: <ClipboardEdit size={20} />,
    label: 'Test Creation',
    active: true,
  },
  {
    icon: <ClipboardList size={20} />,
    label: 'Test Tracking',
  },
  {
    icon: <BookOpen size={20} />,
    label: 'Content',
  },
  {
    icon: <Users size={20} />,
    label: 'Students',
  },
  {
    icon: <Building2 size={20} />,
    label: 'Batches',
  },
  {
    icon: <Package size={20} />,
    label: 'Packages',
  },
  {
    icon: <HelpCircle size={20} />,
    label: 'Doubt Solving',
  },
  {
    icon: <UserCheck size={20} />,
    label: 'Attendance',
  },
  {
    icon: <MessageSquare size={20} />,
    label: 'Messages',
  },
  {
    icon: <Bell size={20} />,
    label: 'Notifications',
  },
  {
    icon: <Settings size={20} />,
    label: 'Settings',
  },
];

export default function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 flex w-60 flex-col border-r border-gray-200 bg-white">
      
      {/* Logo */}
      <div className="flex h-20 items-center justify-center border-b border-gray-100">
        <img
          src={loginLogo}
          alt="Preproute"
          className="h-12 w-auto"
        />
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-1 overflow-y-auto px-3 py-4">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.label}
            type="button"
            className={clsx(
              'flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors',
              item.active
                ? 'bg-indigo-50 text-indigo-600'
                : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'
            )}
          >
            <span
              className={
                item.active
                  ? 'text-indigo-500'
                  : 'text-gray-400'
              }
            >
              {item.icon}
            </span>

            {item.label}
          </button>
        ))}
      </nav>
    </aside>
  );
}