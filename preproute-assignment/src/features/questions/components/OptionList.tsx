export default function OptionList() {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6">
      <h3 className="mb-4 font-semibold">
        Type the options below
      </h3>

      <div className="space-y-4">
        {[1, 2, 3, 4].map((option) => (
          <input
            key={option}
            placeholder={`Option ${option}`}
            className="w-full rounded-lg border border-gray-300 px-4 py-3"
          />
        ))}
      </div>
    </div>
  );
}