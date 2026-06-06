import {
  Bell,
  ChevronDown,
} from 'lucide-react';

export default function TopNav() {
  return (
    <header className="fixed left-60 right-0 top-0 z-10 flex h-16 shrink-0 items-center justify-end gap-4 border-b border-gray-200 bg-white px-6">
      <div className="relative">
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 hover:bg-gray-50"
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
          <span className="text-sm font-semibold text-gray-800">
            Alex Wando
          </span>

          <span className="text-xs text-gray-500">
            Admin
          </span>
        </div>

        <ChevronDown
          size={16}
          className="text-gray-500"
        />
      </div>
    </header>
  );
}