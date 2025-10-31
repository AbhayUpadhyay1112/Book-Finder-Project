import BookCard from "./BookCard";

export default function BookList({ books }) {
  return (
    <div className="grid gap-6 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
      {books.map((b, i) => (
        <BookCard key={i} book={b} />
      ))}
    </div>
  );
}
