import React from "react";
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
  ChevronDown,
} from "lucide-react";
import { clsx } from "clsx";
import { TestForm, TestFormValues } from "../features/tests/components/TestForm";

// ─── Sidebar nav items ────────────────────────────────────────────────────────

interface NavItem {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { icon: <LayoutDashboard size={20} />, label: "Dashboard" },
  { icon: <ClipboardEdit size={20} />, label: "Test Creation", active: true },
  { icon: <ClipboardList size={20} />, label: "Test Tracking" },
  { icon: <BookOpen size={20} />, label: "Content" },
  { icon: <Users size={20} />, label: "Students" },
  { icon: <Building2 size={20} />, label: "Batches" },
  { icon: <Package size={20} />, label: "Packages" },
  { icon: <HelpCircle size={20} />, label: "Doubt Solving" },
  { icon: <UserCheck size={20} />, label: "Attendance" },
  { icon: <MessageSquare size={20} />, label: "Messages" },
  { icon: <Bell size={20} />, label: "Notifications" },
  { icon: <Settings size={20} />, label: "Settings" },
];

// ─── Sidebar ──────────────────────────────────────────────────────────────────

const Sidebar: React.FC = () => (
  <aside className="fixed inset-y-0 left-0 flex w-60 flex-col border-r border-gray-200 bg-white">
    <div className="flex h-16 shrink-0 items-center px-6">
      <span className="text-xl font-bold tracking-tight">
        <span className="text-gray-900">Prep</span>
        <span className="text-indigo-500">route</span>
      </span>
    </div>

    <nav className="flex flex-col gap-0.5 overflow-y-auto px-3 py-2">
      {NAV_ITEMS.map((item) => (
        <button
          key={item.label}
          type="button"
          className={clsx(
            "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
            item.active
              ? "bg-indigo-50 text-indigo-600"
              : "text-gray-500 hover:bg-gray-50 hover:text-gray-700"
          )}
        >
          <span className={item.active ? "text-indigo-500" : "text-gray-400"}>
            {item.icon}
          </span>
          {item.label}
        </button>
      ))}
    </nav>
  </aside>
);

// ─── Top nav ──────────────────────────────────────────────────────────────────

const TopNav: React.FC = () => (
  <header className="fixed left-60 right-0 top-0 z-10 flex h-16 shrink-0 items-center justify-end gap-4 border-b border-gray-200 bg-white px-6">
    <div className="relative">
      <button
        type="button"
        className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 hover:bg-gray-50"
        aria-label="Notifications"
      >
        <Bell size={18} />
      </button>
      <span className="absolute right-1 top-1 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />
    </div>

    <div className="flex items-center gap-2.5">
      <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-indigo-400 bg-amber-200 text-sm font-semibold text-amber-900">
        AW
      </div>
      <div className="flex flex-col leading-tight">
        <span className="text-sm font-semibold text-gray-800">Alex Wando</span>
        <span className="text-xs text-gray-500">Admin</span>
      </div>
      <ChevronDown size={16} className="text-gray-500" />
    </div>
  </header>
);

// ─── Breadcrumb ───────────────────────────────────────────────────────────────

const Breadcrumb: React.FC<{ crumbs: string[] }> = ({ crumbs }) => (
  <nav className="flex items-center gap-1.5 text-sm text-gray-500">
    {crumbs.map((crumb, i) => (
      <React.Fragment key={crumb}>
        {i > 0 && <span className="text-gray-300">/</span>}
        <span
          className={clsx(
            i < crumbs.length - 1 && "cursor-pointer hover:text-gray-700"
          )}
        >
          {crumb}
        </span>
      </React.Fragment>
    ))}
  </nav>
);

// ─── Page ─────────────────────────────────────────────────────────────────────

export const CreateTestPage: React.FC = () => {
  const handleSubmit = (values: TestFormValues) => {
    console.log("Form submitted:", values);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      <TopNav />

      <main className="ml-60 pt-16">
        {/* Breadcrumb bar */}
        <div className="border-b border-gray-200 bg-white px-6 py-4">
          <Breadcrumb
            crumbs={["Test Creation", "Create Test", "Chapter Wise"]}
          />
        </div>

        {/* Form card */}
        <div className="p-6">
          <div className="rounded-xl bg-white p-8 shadow-sm">
            <TestForm
              onSubmit={handleSubmit}
              onCancel={() => console.log("cancelled")}
              submitLabel="Next"
            />
          </div>
        </div>
      </main>
    </div>
  );
};
