import React from 'react';
import { clsx } from 'clsx';

interface Props {
  crumbs: string[];
}

export default function Breadcrumb({
  crumbs,
}: Props) {
  return (
    <nav className="flex items-center gap-1.5 text-sm text-gray-500">
      {crumbs.map((crumb, index) => (
        <React.Fragment key={crumb}>
          {index > 0 && (
            <span className="text-gray-300">
              /
            </span>
          )}

          <span
            className={clsx(
              index < crumbs.length - 1 &&
                'cursor-pointer hover:text-gray-700'
            )}
          >
            {crumb}
          </span>
        </React.Fragment>
      ))}
    </nav>
  );
}