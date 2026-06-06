import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import {
  questionSchema,
  QuestionFormValues,
} from '../schemas/questionSchema';

interface Props {
  onAddQuestion: (
    data: QuestionFormValues
  ) => void;
}

export default function QuestionForm({
  onAddQuestion,
}: Props) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<QuestionFormValues>({
    resolver: zodResolver(questionSchema),
  });

  const submitHandler = (
    data: QuestionFormValues
  ) => {
    onAddQuestion(data);

    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(submitHandler)}
      className="space-y-8"
    >
      {/* Question Editor */}

      <div>
        <h3 className="mb-4 text-lg font-semibold">
          Add Question
        </h3>

        <textarea
          rows={6}
          placeholder="Type question here..."
          className="w-full rounded-lg border border-gray-300 p-4 outline-none focus:border-indigo-500"
          {...register('question')}
        />

        <p className="mt-1 text-sm text-red-500">
          {errors.question?.message}
        </p>
      </div>

      {/* Options */}

      <div>
        <h3 className="mb-4 font-medium">
          Type the options below
        </h3>

        <div className="space-y-4">

          <div className="flex items-center gap-4">
            <input
              type="radio"
              value="option1"
              {...register(
                'correct_option'
              )}
            />

            <input
              placeholder="Option 1"
              className="flex-1 rounded-lg border border-gray-300 px-4 py-3"
              {...register('option1')}
            />
          </div>

          <div className="flex items-center gap-4">
            <input
              type="radio"
              value="option2"
              {...register(
                'correct_option'
              )}
            />

            <input
              placeholder="Option 2"
              className="flex-1 rounded-lg border border-gray-300 px-4 py-3"
              {...register('option2')}
            />
          </div>

          <div className="flex items-center gap-4">
            <input
              type="radio"
              value="option3"
              {...register(
                'correct_option'
              )}
            />

            <input
              placeholder="Option 3"
              className="flex-1 rounded-lg border border-gray-300 px-4 py-3"
              {...register('option3')}
            />
          </div>

          <div className="flex items-center gap-4">
            <input
              type="radio"
              value="option4"
              {...register(
                'correct_option'
              )}
            />

            <input
              placeholder="Option 4"
              className="flex-1 rounded-lg border border-gray-300 px-4 py-3"
              {...register('option4')}
            />
          </div>
        </div>
      </div>

      {/* Solution */}

      <div>
        <h3 className="mb-4 font-medium">
          Add Solution
        </h3>

        <textarea
          rows={5}
          placeholder="Type solution here..."
          className="w-full rounded-lg border border-gray-300 p-4"
        />
      </div>

      {/* Settings */}

      <div>
        <h3 className="mb-4 font-medium">
          Question Settings
        </h3>

        <div className="grid grid-cols-3 gap-6">

          <select className="rounded-lg border border-gray-300 p-3">
            <option>
              Select Difficulty
            </option>

            <option>Easy</option>
            <option>Medium</option>
            <option>Hard</option>
          </select>

          <select className="rounded-lg border border-gray-300 p-3">
            <option>
              Select Topic
            </option>
          </select>

          <select className="rounded-lg border border-gray-300 p-3">
            <option>
              Select Sub Topic
            </option>
          </select>

        </div>
      </div>

      {/* Button */}

      <div className="flex justify-end">
        <button
          type="submit"
          className="rounded-lg bg-indigo-600 px-8 py-3 text-white hover:bg-indigo-700"
        >
          Add Question
        </button>
      </div>
    </form>
  );
}