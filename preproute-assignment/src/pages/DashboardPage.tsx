import { useNavigate } from 'react-router-dom';

import DashboardLayout from '@/components/layout/DashboardLayout';
import Breadcrumb from '@/components/layout/Breadcrumb';

import { ROUTES } from '@/constants/routes';

import { useTests } from '@/features/tests/hooks/useTests';
import { TestsTable } from '@/features/dashboard/components/TestsTable';

export default function DashboardPage() {
  const navigate = useNavigate();

  const {
    data: tests,
    isLoading,
    isError,
  } = useTests();

  return (
    <DashboardLayout>
      <div className="border-b border-gray-200 bg-white px-6 py-4">
        <Breadcrumb
          crumbs={[
            'Dashboard',
            'All Tests',
          ]}
        />
      </div>

      <div className="p-6">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Test Dashboard
            </h1>

            <p className="mt-1 text-gray-500">
              Manage and monitor all tests
            </p>
          </div>

          <button
            onClick={() =>
              navigate('/tests/create')
            }
            className="rounded-lg bg-indigo-600 px-6 py-3 font-medium text-white hover:bg-indigo-700"
          >
            + Create Test
          </button>
        </div>

        {isLoading && (
          <div className="rounded-xl bg-white p-8 text-center shadow-sm">
            Loading tests...
          </div>
        )}

        {isError && (
          <div className="rounded-xl bg-red-50 p-8 text-center text-red-600 shadow-sm">
            Failed to load tests
          </div>
        )}

        {!isLoading &&
          !isError &&
          tests?.length === 0 && (
            <div className="rounded-xl bg-white p-8 text-center shadow-sm">
              No tests found
            </div>
          )}

        {!isLoading &&
          !isError &&
          tests?.length > 0 && (
            <div className="overflow-hidden rounded-xl bg-white shadow-sm">
              <TestsTable
                tests={tests}
                onEdit={(id) =>
                  navigate(
                    ROUTES.TEST_EDIT(id)
                  )
                }
                onManageQuestions={(
                  id
                ) =>
                  navigate(
                    ROUTES.TEST_QUESTIONS(
                      id
                    )
                  )
                }
                onPreview={(id) =>
                  navigate(
                    ROUTES.TEST_PREVIEW(
                      id
                    )
                  )
                }
              />
            </div>
          )}
      </div>
    </DashboardLayout>
  );
}