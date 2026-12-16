
export default function Navbar() {
  return (
    <header className="flex h-16 items-center justify-between border-b bg-white px-6">
      <h2 className="font-semibold text-gray-800">
        Dashboard
      </h2>

      <div className="flex items-center gap-3">
        <span className="text-sm text-gray-600">
          Administrator
        </span>

        <div className="flex size-9 items-center justify-center rounded-full bg-indigo-600 text-white">
          A
        </div>
      </div>
    </header>
  );
}
