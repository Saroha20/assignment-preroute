import React from "react";
import { clsx } from "clsx";

interface Tab {
  label: string;
  value: string;
}

interface SegmentedTabsProps {
  tabs: Tab[];
  value: string;
  onChange: (value: string) => void;
}

export const SegmentedTabs: React.FC<SegmentedTabsProps> = ({
  tabs,
  value,
  onChange,
}) => {
  return (
    <div className="inline-flex items-center gap-0.5 rounded-xl border border-gray-200 bg-white p-1">
      {tabs.map((tab) => {
        const isActive = tab.value === value;
        return (
          <button
            key={tab.value}
            type="button"
            onClick={() => onChange(tab.value)}
            className={clsx(
              "rounded-lg px-4 py-2 text-sm font-medium transition-colors focus:outline-none",
              isActive
                ? "bg-indigo-50 text-indigo-600"
                : "text-gray-400 hover:text-gray-600"
            )}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
};
