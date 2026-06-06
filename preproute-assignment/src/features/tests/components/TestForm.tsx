import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";

import { testSchema } from "../schemas/testSchema";

import { useSubjects } from "../hooks/useSubjects";
import { useTopics } from "../hooks/useTopics";
import { useSubTopics } from "../hooks/useSubTopics";
import { useCreateTest } from "../hooks/useCreateTest";

export default function TestForm() {
  const navigate = useNavigate();

  const { mutate: createTest } = useCreateTest();

  const { data: subjects = [] } = useSubjects();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(testSchema),

    defaultValues: {
      type: "chapterwise",
      topics: [],
      sub_topics: [],
      correct_marks: 4,
      wrong_marks: -1,
      unattempt_marks: 0,
      difficulty: "medium",
    },
  });

  const selectedSubject = watch("subject");

  const selectedTopic = watch("topics.0");

  const { data: topics = [] } = useTopics(selectedSubject || "");

  const { data: subTopics = [] } = useSubTopics(
    selectedTopic ? [selectedTopic] : [],
  );

  const onSubmit = (data: any) => {
    createTest(
      {
        ...data,
        status: "draft",
      },
      {
        onSuccess: (response: any) => {
          console.log("SUCCESS RESPONSE");
          console.log(response);

          const testId = response.data.id;

          console.log(`/tests/${testId}/questions`);

          navigate(`/tests/${testId}/questions`);
        },
      },
    );
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Create Test</h1>

        <p className="mt-1 text-sm text-gray-500">
          Configure your test details
        </p>
      </div>
      <div className="flex gap-4 border-b border-gray-200 pb-6">
        <button
          type="button"
          onClick={() => setValue("type", "chapterwise")}
          className="rounded-lg bg-indigo-600 px-5 py-2 text-white"
        >
          Chapter Wise
        </button>

        <button
          type="button"
          onClick={() => setValue("type", "mock")}
          className="rounded-lg border border-gray-300 px-5 py-2"
        >
          Mock
        </button>

        <button
          type="button"
          onClick={() => setValue("type", "pyq")}
          className="rounded-lg border border-gray-300 px-5 py-2"
        >
          PYQ
        </button>
      </div>
      {/* Row 1 */}

      <div className="grid grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Test Name
          </label>

          <input
            type="text"
            placeholder="Enter test name"
            className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-indigo-500 focus:outline-none"
            {...register("name")}
          />

          <p className="mt-1 text-sm text-red-500">
            {errors.name?.message as string}
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Subject
          </label>

          <select
            className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-3"
            {...register("subject")}
          >
            <option value="">Select Subject</option>

            {subjects.map((subject) => (
              <option key={subject.id} value={subject.id}>
                {subject.name}
              </option>
            ))}
          </select>

          <p className="mt-1 text-sm text-red-500">
            {errors.subject?.message as string}
          </p>
        </div>
      </div>

      {/* Row 2 */}

      {/* Row 2 */}

      <div className="grid grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Duration (Minutes)
          </label>

          <input
            type="number"
            placeholder="Enter time"
            className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-3"
            {...register("total_time")}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Test Difficulty Level
          </label>

          <div className="mt-4 flex gap-10">
            <label className="flex items-center gap-2">
              <input type="radio" value="easy" {...register("difficulty")} />
              Easy
            </label>

            <label className="flex items-center gap-2">
              <input type="radio" value="medium" {...register("difficulty")} />
              Medium
            </label>

            <label className="flex items-center gap-2">
              <input type="radio" value="hard" {...register("difficulty")} />
              Difficult
            </label>
          </div>
        </div>
      </div>

      {/* Row 3 */}

      <div className="grid grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Topic
          </label>

          <select
            className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-3"
            {...register("topics.0")}
          >
            <option value="">Select Topic</option>

            {topics.map((topic) => (
              <option key={topic.id} value={topic.id}>
                {topic.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Sub Topic
          </label>

          <select
            className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-3"
            {...register("sub_topics.0")}
          >
            <option value="">Select Sub Topic</option>

            {subTopics.map((subTopic) => (
              <option key={subTopic.id} value={subTopic.id}>
                {subTopic.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Marks */}

      <div>
        <h3 className="mb-4 text-lg font-semibold">Marking Scheme</h3>

        <div className="grid grid-cols-5 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Correct Marks
            </label>

            <input
              type="number"
              className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-3"
              {...register("correct_marks")}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Wrong Marks
            </label>

            <input
              type="number"
              className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-3"
              {...register("wrong_marks")}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Unattempt Marks
            </label>

            <input
              type="number"
              className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-3"
              {...register("unattempt_marks")}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              No of Questions
            </label>

            <input
              type="number"
              className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-3"
              {...register("total_questions")}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Total Marks
            </label>

            <input
              type="number"
              className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-3"
              {...register("total_marks")}
            />
          </div>
        </div>
      </div>

      {/* Totals */}

      <div className="flex justify-end gap-4">
        <div className="text-red-500 text-sm">
          {errors.name && <p>Name Error</p>}
          {errors.subject && <p>Subject Error</p>}
          {errors.topics && <p>Topic Error</p>}
          {errors.sub_topics && <p>Sub Topic Error</p>}
          {errors.total_time && <p>Duration Error</p>}
          {errors.total_marks && <p>Total Marks Error</p>}
          {errors.total_questions && <p>Total Questions Error</p>}
          {errors.type && <p>Type Error</p>}
        </div>
        <button
          type="button"
          className="rounded-lg border border-gray-300 px-6 py-3"
        >
          Cancel
        </button>

        <button
          type="submit"
          className="rounded-lg bg-indigo-600 px-6 py-3 text-white hover:bg-indigo-700"
        >
          Next
        </button>
      </div>
    </form>
  );
}
