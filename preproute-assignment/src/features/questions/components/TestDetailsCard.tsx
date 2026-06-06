export default function TestDetailsCard() {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6">
      <div className="mb-4 flex items-center gap-3">
        <span className="rounded-full bg-indigo-900 px-3 py-1 text-xs text-white">
          Chapter Wise
        </span>

        <span className="rounded-full bg-green-100 px-3 py-1 text-xs text-green-700">
          Easy
        </span>
      </div>

      <h2 className="mb-4 text-xl font-semibold">
        Chapter 1
      </h2>

      <div className="grid grid-cols-2 gap-4 text-sm">
        <div>
          <strong>Subject:</strong> English
        </div>

        <div>
          <strong>Topic:</strong> Grammar
        </div>

        <div>
          <strong>Sub Topic:</strong> Application
        </div>

        <div>
          <strong>Duration:</strong> 60 Min
        </div>
      </div>
    </div>
  );
}