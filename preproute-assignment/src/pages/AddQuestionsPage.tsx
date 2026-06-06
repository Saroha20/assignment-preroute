import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import DashboardLayout from '@/components/layout/DashboardLayout';
import Breadcrumb from '@/components/layout/Breadcrumb';

import QuestionForm from '@/features/questions/components/QuestionForm';

import { Question } from '@/features/questions/types/question.types';
import { QuestionFormValues } from '@/features/questions/schemas/questionSchema';

import { useCreateQuestions } from '@/features/questions/hooks/useCreateQuestions';
import { useTest } from '@/features/tests/hooks/useTest';

export default function AddQuestionsPage() {
  const { id } = useParams();

  const navigate = useNavigate();

  const { mutate: createQuestions } =
    useCreateQuestions();

  const { data: test } = useTest(id || '');

  const [questions, setQuestions] =
    useState<Question[]>([]);

  const [currentQuestion, setCurrentQuestion] =
    useState(0);

  const addQuestion = (
    question: QuestionFormValues
  ) => {
    setQuestions((prev) => [
      ...prev,
      {
        ...question,
        type: 'mcq',
        subject: test?.subject || '',
        test_id: id!,
      },
    ]);
  };

  const handleSaveQuestions = () => {
    if (questions.length === 0) {
      alert('Add at least one question');
      return;
    }

    createQuestions(
      { questions },
      {
        onSuccess: () => {
          navigate(`/tests/${id}/preview`);
        },
      }
    );
  };

  return (
    <DashboardLayout>
      <div className="border-b border-gray-200 bg-white px-6 py-4">
        <Breadcrumb
          crumbs={[
            'Test Creation',
            'Create Test',
            'Questions',
          ]}
        />
      </div>

      <div className="flex gap-6 p-6">

        {/* Sidebar */}

        <div className="w-72 rounded-xl border border-gray-200 bg-white p-4">

          <h3 className="mb-6 font-semibold">
            Question Creation
          </h3>

          <div className="space-y-3">
            {Array.from({
              length:
                test?.total_questions || 10,
            }).map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() =>
                  setCurrentQuestion(index)
                }
                className={`flex w-full items-center justify-between rounded-lg border px-4 py-3 text-sm
                ${
                  currentQuestion === index
                    ? 'border-indigo-500 bg-indigo-50'
                    : 'border-gray-200'
                }`}
              >
                <span>
                  Question {index + 1}
                </span>

                {index < questions.length && (
                  <span>✓</span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}

        <div className="flex-1 space-y-6">

          {/* Test Card */}

          <div className="rounded-xl border border-gray-200 bg-white p-6">

            <div className="mb-3 flex items-center gap-3">

              <span className="rounded-full bg-indigo-900 px-3 py-1 text-xs text-white">
                {test?.type}
              </span>

              <span className="rounded-full bg-emerald-500 px-3 py-1 text-xs text-white">
                {test?.difficulty}
              </span>
            </div>

            <h2 className="mb-4 text-xl font-bold">
              {test?.name}
            </h2>

            <div className="grid grid-cols-3 gap-4 text-sm">

              <div>
                <span className="text-gray-500">
                  Subject:
                </span>{' '}
                {test?.subject_name}
              </div>

              <div>
                <span className="text-gray-500">
                  Duration:
                </span>{' '}
                {test?.total_time} min
              </div>

              <div>
                <span className="text-gray-500">
                  Questions:
                </span>{' '}
                {test?.total_questions}
              </div>

              <div>
                <span className="text-gray-500">
                  Topic:
                </span>{' '}
                {test?.topic_name}
              </div>

              <div>
                <span className="text-gray-500">
                  Marks:
                </span>{' '}
                {test?.total_marks}
              </div>
            </div>
          </div>

          {/* Question Counter */}

          <div className="flex items-center justify-between">

            <h2 className="text-lg font-semibold">
              Question {currentQuestion + 1}/
              {test?.total_questions || 10}
            </h2>

            <button
              className="rounded-lg border px-4 py-2 text-sm"
              type="button"
            >
              MCQ
            </button>
          </div>

          {/* Question Form */}

          <div className="rounded-xl border border-gray-200 bg-white p-8">
            <QuestionForm
  onAddQuestion={addQuestion}
/>
          </div>

          {/* Added Questions */}

          <div className="rounded-xl border border-gray-200 bg-white p-6">

            <h3 className="mb-5 text-lg font-semibold">
              Added Questions (
              {questions.length})
            </h3>

            <div className="space-y-4">

              {questions.map((q, index) => (
                <div
                  key={index}
                  className="rounded-lg border p-4"
                >
                  <h4 className="mb-2 font-medium">
                    Question {index + 1}
                  </h4>

                  <p className="mb-4">
                    {q.question}
                  </p>

                  <div className="grid grid-cols-2 gap-2">

                    <div>
                      A. {q.option1}
                    </div>

                    <div>
                      B. {q.option2}
                    </div>

                    <div>
                      C. {q.option3}
                    </div>

                    <div>
                      D. {q.option4}
                    </div>

                  </div>

                  <div className="mt-3 text-green-600">
                    Correct:
                    {' '}
                    {q.correct_option}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex justify-between">

              <button
                type="button"
                className="rounded-lg border px-6 py-3"
              >
                Previous
              </button>

              <button
                type="button"
                onClick={handleSaveQuestions}
                className="rounded-lg bg-indigo-600 px-8 py-3 text-white"
              >
                Save & Continue
              </button>

            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}