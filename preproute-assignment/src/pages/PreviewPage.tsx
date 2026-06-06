import {
  useParams,
  useNavigate,
} from 'react-router-dom';

import toast from 'react-hot-toast';

import DashboardLayout from '@/components/layout/DashboardLayout';
import Breadcrumb from '@/components/layout/Breadcrumb';

import { useTest } from '@/features/tests/hooks/useTest';
import { useUpdateTest } from '@/features/tests/hooks/useUpdateTest';

export default function PreviewPage() {
  const { id } = useParams();

  const navigate = useNavigate();

  const {
    data: test,
    isLoading,
    isError,
  } = useTest(id!);

  const {
    mutate: updateTest,
  } = useUpdateTest();

  const handlePublish = () => {
    updateTest(
      {
        id: id!,
        payload: {
          status: 'live',
        },
      },
      {
        onSuccess: () => {
          toast.success(
            'Test Published Successfully'
          );

          navigate('/dashboard');
        },

        onError: () => {
          toast.error(
            'Failed to publish test'
          );
        },
      }
    );
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (isError || !test) {
    return (
      <div>
        Failed to load preview
      </div>
    );
  }

  return (
    <DashboardLayout>
      <div className="border-b border-gray-200 bg-white px-6 py-4">
        <Breadcrumb
          crumbs={[
            'Test Creation',
            'Preview Test',
          ]}
        />
      </div>

      <div className="p-6">
        <div className="rounded-xl bg-white p-8 shadow-sm">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">
                {test.name}
              </h1>

              <p className="mt-2 text-gray-500">
                Review before publishing
              </p>
            </div>

            <button
              onClick={handlePublish}
              className="rounded-lg bg-green-600 px-6 py-3 text-white hover:bg-green-700"
            >
              Publish Test
            </button>
          </div>

          <div className="grid grid-cols-4 gap-4">
            <div className="rounded-lg bg-gray-50 p-4">
              <p className="text-sm text-gray-500">
                Subject
              </p>

              <p className="font-semibold">
                {test.subject}
              </p>
            </div>

            <div className="rounded-lg bg-gray-50 p-4">
              <p className="text-sm text-gray-500">
                Difficulty
              </p>

              <p className="font-semibold capitalize">
                {test.difficulty}
              </p>
            </div>

            <div className="rounded-lg bg-gray-50 p-4">
              <p className="text-sm text-gray-500">
                Questions
              </p>

              <p className="font-semibold">
                {test.questions?.length || 0}
              </p>
            </div>

            <div className="rounded-lg bg-gray-50 p-4">
              <p className="text-sm text-gray-500">
                Duration
              </p>

              <p className="font-semibold">
                {test.total_time} min
              </p>
            </div>
          </div>

          <div className="mt-8 rounded-lg border border-gray-200 p-6">
            <h2 className="mb-4 text-xl font-semibold">
              Questions
            </h2>

            <p className="mb-4 text-gray-600">
              Total Questions Added:{' '}
              {test.questions?.length || 0}
            </p>

            {test.questions?.length ? (
              <div className="space-y-3">
                {test.questions.map(
                  (
                    questionId,
                    index
                  ) => (
                    <div
                      key={questionId}
                      className="rounded-lg border border-gray-200 p-4"
                    >
                      <p className="font-medium">
                        Question{' '}
                        {index + 1}
                      </p>

                      <p className="text-sm text-gray-500">
                        ID:{' '}
                        {questionId}
                      </p>
                    </div>
                  )
                )}
              </div>
            ) : (
              <p className="text-gray-400">
                No questions added
              </p>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}