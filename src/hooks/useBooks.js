import { useState } from "react";

export default function useBooks() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);

  async function searchBooks(query) {
    setLoading(true);
    const res = await fetch(`https://openlibrary.org/search.json?title=${query}`);
    const data = await res.json();

    const formatted = data.docs.slice(0, 20).map((b) => ({
      title: b.title,
      author: b.author_name?.[0] || "Unknown",
      year: b.first_publish_year || "N/A",
      cover: b.cover_i
        ? `https://covers.openlibrary.org/b/id/${b.cover_i}-M.jpg`
        : "https://via.placeholder.com/150",
    }));

    setBooks(formatted);
    setLoading(false);
  }

  return { books, loading, searchBooks };
}
