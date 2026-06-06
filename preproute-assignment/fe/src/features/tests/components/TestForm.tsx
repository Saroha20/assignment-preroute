import React, { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { SegmentedTabs } from "../../../components/ui/SegmentedTabs";
import { SelectField } from "../../../components/ui/SelectField";
import { InputField } from "../../../components/ui/InputField";
import { RadioGroup } from "../../../components/ui/RadioGroup";
import { NumberStepper } from "../../../components/ui/NumberStepper";
import { Button } from "../../../components/ui/Button";
import { Label } from "../../../components/ui/Label";

// ─── Types ────────────────────────────────────────────────────────────────────

export type TestType = "chapter-wise" | "pyq" | "mock-test";
export type Difficulty = "easy" | "medium" | "difficult";

export interface TestFormValues {
  testType: TestType;
  subject: string;
  nameOfTest: string;
  topic: string;
  subTopic: string;
  durationMinutes: string;
  difficulty: Difficulty;
  markingWrong: number;
  markingUnattempted: number;
  markingCorrect: number;
  noOfQuestions: string;
  totalMarks: string;
}

interface TestFormProps {
  defaultValues?: Partial<TestFormValues>;
  onSubmit: (values: TestFormValues) => void;
  onCancel?: () => void;
  submitLabel?: string;
}

// ─── Static data ──────────────────────────────────────────────────────────────

const TEST_TYPE_TABS = [
  { label: "Chapter Wise", value: "chapter-wise" },
  { label: "PYQ", value: "pyq" },
  { label: "Mock Test", value: "mock-test" },
];

const DIFFICULTY_OPTIONS = [
  { label: "Easy", value: "easy" },
  { label: "Medium", value: "medium" },
  { label: "Difficult", value: "difficult" },
];

const SUBJECT_OPTIONS = [
  { label: "Mathematics", value: "mathematics" },
  { label: "Physics", value: "physics" },
  { label: "Chemistry", value: "chemistry" },
  { label: "English", value: "english" },
];

const TOPIC_OPTIONS = [
  { label: "Algebra", value: "algebra" },
  { label: "Grammar", value: "grammar" },
  { label: "Thermodynamics", value: "thermodynamics" },
];

const SUB_TOPIC_OPTIONS = [
  { label: "Application", value: "application" },
  { label: "Theory", value: "theory" },
  { label: "Practice", value: "practice" },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

const formatSigned = (n: number): string => (n > 0 ? `+${n}` : String(n));

// Layout helper: two equal columns with consistent gap
const TwoColumnRow: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => (
  <div className="grid grid-cols-2 gap-6 lg:gap-10">{children}</div>
);

// ─── Component ────────────────────────────────────────────────────────────────

export const TestForm: React.FC<TestFormProps> = ({
  defaultValues,
  onSubmit,
  onCancel,
  submitLabel = "Next",
}) => {
  const [testType, setTestType] = useState<TestType>(
    defaultValues?.testType ?? "chapter-wise"
  );
  const [markingWrong, setMarkingWrong] = useState(
    defaultValues?.markingWrong ?? -1
  );
  const [markingUnattempted, setMarkingUnattempted] = useState(
    defaultValues?.markingUnattempted ?? 0
  );
  const [markingCorrect, setMarkingCorrect] = useState(
    defaultValues?.markingCorrect ?? 5
  );

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<
    Omit<
      TestFormValues,
      "testType" | "markingWrong" | "markingUnattempted" | "markingCorrect"
    >
  >({
    defaultValues: {
      subject: defaultValues?.subject ?? "",
      nameOfTest: defaultValues?.nameOfTest ?? "",
      topic: defaultValues?.topic ?? "",
      subTopic: defaultValues?.subTopic ?? "",
      durationMinutes: defaultValues?.durationMinutes ?? "",
      difficulty: defaultValues?.difficulty ?? "easy",
      noOfQuestions: defaultValues?.noOfQuestions ?? "",
      totalMarks: defaultValues?.totalMarks ?? "",
    },
  });

  const onValid = handleSubmit((data) => {
    onSubmit({
      ...data,
      testType,
      markingWrong,
      markingUnattempted,
      markingCorrect,
    });
  });

  return (
    <form onSubmit={onValid} noValidate className="flex flex-col gap-8">
      {/* Test-type tabs */}
      <SegmentedTabs
        tabs={TEST_TYPE_TABS}
        value={testType}
        onChange={(v) => setTestType(v as TestType)}
      />

      {/* Row 1 – Subject / Name of Test */}
      <TwoColumnRow>
        <SelectField
          id="subject"
          label="Subject"
          placeholder="Choose from Drop-down"
          options={SUBJECT_OPTIONS}
          error={errors.subject?.message}
          {...register("subject", { required: "Subject is required" })}
        />
        <InputField
          id="nameOfTest"
          label="Name of Test"
          placeholder="Enter name of Test"
          error={errors.nameOfTest?.message}
          {...register("nameOfTest", { required: "Name is required" })}
        />
      </TwoColumnRow>

      {/* Row 2 – Topic / Sub Topic */}
      <TwoColumnRow>
        <SelectField
          id="topic"
          label="Topic"
          placeholder="Choose from Drop-down"
          options={TOPIC_OPTIONS}
          {...register("topic")}
        />
        <SelectField
          id="subTopic"
          label="Sub Topic"
          placeholder="Choose from Drop-down"
          options={SUB_TOPIC_OPTIONS}
          {...register("subTopic")}
        />
      </TwoColumnRow>

      {/* Row 3 – Duration / Difficulty */}
      <TwoColumnRow>
        <InputField
          id="durationMinutes"
          label="Duration (Minutes)"
          placeholder="Enter the time"
          type="number"
          min={1}
          {...register("durationMinutes")}
        />

        <div className="flex flex-col gap-2">
          <Label>Test Difficulty Level</Label>
          {/* height matches input so the row stays vertically aligned */}
          <div className="flex items-center min-h-[46px]">
            <Controller
              name="difficulty"
              control={control}
              render={({ field }) => (
                <RadioGroup
                  name="difficulty"
                  options={DIFFICULTY_OPTIONS}
                  value={field.value}
                  onChange={field.onChange}
                />
              )}
            />
          </div>
        </div>
      </TwoColumnRow>

      {/* Marking Scheme */}
      <div className="flex flex-col gap-4">
        <Label>Marking Scheme:</Label>

        <TwoColumnRow>
          {/* Left half: three steppers */}
          <div className="grid grid-cols-3 gap-4">
            <NumberStepper
              label="Wrong Answer"
              value={markingWrong}
              onChange={setMarkingWrong}
              min={-10}
              max={0}
              formatDisplay={formatSigned}
            />
            <NumberStepper
              label="Unattempted"
              value={markingUnattempted}
              onChange={setMarkingUnattempted}
              min={-10}
              max={10}
              formatDisplay={formatSigned}
            />
            <NumberStepper
              label="Correct Answer"
              value={markingCorrect}
              onChange={setMarkingCorrect}
              min={0}
              max={20}
              formatDisplay={formatSigned}
            />
          </div>

          {/* Right half: counts */}
          <div className="grid grid-cols-2 gap-4">
            <InputField
              id="noOfQuestions"
              label="No of Questions"
              placeholder="Ex: 50"
              type="number"
              min={1}
              {...register("noOfQuestions")}
            />
            <InputField
              id="totalMarks"
              label="Total Marks"
              placeholder="Auto-calculated"
              readOnly
              labelMuted
              className="cursor-not-allowed bg-gray-50 text-gray-400"
              {...register("totalMarks")}
            />
          </div>
        </TwoColumnRow>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-end gap-3 border-t border-gray-100 pt-4">
        {onCancel && (
          <Button type="button" variant="ghost" onClick={onCancel}>
            Cancel
          </Button>
        )}
        <Button type="submit" variant="primary">
          {submitLabel}
        </Button>
      </div>
    </form>
  );
};
