import { useState } from "react";
import SearchBar from "../components/SearchBar";
import BookList from "../components/BookList";
import useBooks from "../hooks/useBooks";

export default function Home() {
  const [query, setQuery] = useState("");
  const { books, loading, searchBooks } = useBooks();

  function handleSearch() {
    if (query.trim() !== "") {
      searchBooks(query);
    }
  }

  return (
    // <div className="p-6 max-w-5xl mx-auto">
    <div className="p-6 max-w-6xl mx-auto min-h-screen bg-gray-50">

      <h1 className="text-4xl font-bold text-center mb-6">
        Book Finder 📚
      </h1>

      <SearchBar value={query} onChange={setQuery} onSearch={handleSearch} />

      {loading && (
        <p className="text-center text-lg text-gray-500">Searching...</p>
      )}

      {!loading && books.length === 0 && (
        <p className="text-center text-gray-500">No books found. Try searching!</p>
      )}

      <BookList books={books} />
    </div>
  );
}
