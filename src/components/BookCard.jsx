export default function BookCard({ book }) {
  return (
    <div className="border rounded-lg shadow hover:shadow-lg transition p-4 bg-white flex flex-col">
      <img
        src={book.cover}
        alt={book.title}
        className="w-full h-56 object-cover rounded mb-4"
      />

      <h2 className="font-semibold text-lg truncate">{book.title}</h2>

      <p className="text-sm text-gray-700 mt-1">{book.author}</p>
      <p className="text-xs text-gray-500">Published: {book.year}</p>

      <button
        className="mt-auto bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        onClick={() => window.open(`https://openlibrary.org/search?q=${book.title}`, "_blank")}
      >
        More Info
      </button>
    </div>
  );
}
