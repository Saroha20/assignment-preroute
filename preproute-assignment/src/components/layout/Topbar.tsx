export default function Topbar() {
  return (
    <header className="h-20 bg-white border-b border-gray-200 flex justify-end items-center px-8">
      <div className="flex items-center gap-4">
        <button className="w-12 h-12 rounded-full border">
          🔔
        </button>

        <div className="flex items-center gap-3">
          <img
            src="https://i.pravatar.cc/48"
            alt="avatar"
            className="w-12 h-12 rounded-full border border-indigo-500"
          />

          <div>
            <p className="font-semibold text-gray-700">
              Alex Wando
            </p>

            <p className="text-xs text-gray-500">
              Admin
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}