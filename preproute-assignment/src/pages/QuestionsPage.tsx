import DashboardLayout from '@/components/layout/DashboardLayout';
import Breadcrumb from '@/components/layout/Breadcrumb';

import QuestionSidebar from '@/features/questions/components/QuestionSidebar';
import TestDetailsCard from '@/features/questions/components/TestDetailsCard';
import QuestionEditor from '@/features/questions/components/QuestionEditor';
import OptionList from '@/features/questions/components/OptionList';

export default function QuestionsPage() {
  return (
    <DashboardLayout>
      <div className="border-b border-gray-200 bg-white px-6 py-4">
        <Breadcrumb
          crumbs={[
            'Test Creation',
            'Create Test',
            'Chapter Wise',
          ]}
        />
      </div>

      <div className="flex">
        <QuestionSidebar />

        <div className="flex-1 space-y-6 p-6">
          <TestDetailsCard />

          <QuestionEditor />

          <OptionList />

          <div className="flex justify-end">
            <button className="rounded-lg bg-indigo-600 px-6 py-3 text-white">
              Save Question
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}