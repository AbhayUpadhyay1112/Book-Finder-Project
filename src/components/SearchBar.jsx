export default function SearchBar({ value, onChange, onSearch }) {
  return (
    <div className="flex items-center justify-center gap-2 mb-6">
      <input
        type="text"
        placeholder="Search books..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="border px-4 py-2 rounded w-1/2 focus:outline-blue-500"
      />
      <button
        onClick={onSearch}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Search
      </button>
    </div>
  );
}
