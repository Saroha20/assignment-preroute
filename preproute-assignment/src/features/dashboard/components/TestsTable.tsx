import { Test } from '@/features/tests/types/test.types';

interface TestsTableProps {
  tests: Test[];

  onEdit: (id: string) => void;
  onManageQuestions: (id: string) => void;
  onPreview: (id: string) => void;
}

export function TestsTable({
  tests,
  onEdit,
  onManageQuestions,
  onPreview,
}: TestsTableProps) {
  const getStatusColor = (
    status: string
  ) => {
    switch (status) {
      case 'live':
        return 'bg-green-100 text-green-700';

      case 'draft':
        return 'bg-yellow-100 text-yellow-700';

      case 'scheduled':
        return 'bg-blue-100 text-blue-700';

      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
              Test Name
            </th>

            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
              Subject
            </th>

            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
              Type
            </th>

            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
              Difficulty
            </th>

            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
              Questions
            </th>

            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
              Duration
            </th>

            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
              Status
            </th>

            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
              Created
            </th>

            <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700">
              Actions
            </th>
          </tr>
        </thead>

        <tbody>
          {tests.map((test) => (
            <tr
              key={test.id}
              className="border-t border-gray-100 hover:bg-gray-50"
            >
              <td className="px-6 py-4">
                <div className="font-medium text-gray-900">
                  {test.name}
                </div>
              </td>

              <td className="px-6 py-4 text-gray-600">
                {test.subject}
              </td>

              <td className="px-6 py-4 capitalize text-gray-600">
                {test.type}
              </td>

              <td className="px-6 py-4 capitalize text-gray-600">
                {test.difficulty}
              </td>

              <td className="px-6 py-4 text-gray-600">
                {test.total_questions}
              </td>

              <td className="px-6 py-4 text-gray-600">
                {test.total_time} min
              </td>

              <td className="px-6 py-4">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${getStatusColor(
                    test.status || 'draft'
                  )}`}
                >
                  {test.status || 'draft'}
                </span>
              </td>

              <td className="px-6 py-4 text-gray-600">
                {new Date(
                  test.created_at
                ).toLocaleDateString()}
              </td>

              <td className="px-6 py-4">
                <div className="flex justify-center gap-2">
                  <button
                    onClick={() =>
                      onEdit(test.id)
                    }
                    className="rounded-md bg-blue-600 px-3 py-2 text-xs text-white hover:bg-blue-700"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() =>
                      onManageQuestions(
                        test.id
                      )
                    }
                    className="rounded-md bg-green-600 px-3 py-2 text-xs text-white hover:bg-green-700"
                  >
                    Questions
                  </button>

                  <button
                    onClick={() =>
                      onPreview(test.id)
                    }
                    className="rounded-md bg-purple-600 px-3 py-2 text-xs text-white hover:bg-purple-700"
                  >
                    Preview
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}