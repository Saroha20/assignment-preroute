export default function QuestionEditor() {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6">
      <h3 className="mb-4 text-lg font-semibold">
        Question 1 / 50
      </h3>

      <textarea
        rows={8}
        placeholder="Type your question here..."
        className="w-full rounded-lg border border-gray-300 p-4"
      />
    </div>
  );
}