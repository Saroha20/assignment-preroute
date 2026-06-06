import DashboardLayout from '@/components/layout/DashboardLayout';
import Breadcrumb from '@/components/layout/Breadcrumb';
import TestForm from '@/features/tests/components/TestForm';

export default function CreateTestPage() {
  const handleSubmit = (data: any) => {
    console.log(data);
  };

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

      <div className="p-8">
  <div className="mx-auto max-w-7xl rounded-2xl border border-gray-200 bg-white p-10 shadow-sm">
    <TestForm />
  </div>
</div>
    </DashboardLayout>
  );
}