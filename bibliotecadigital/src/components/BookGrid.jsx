import BookCard from "./BookCard";

function BookGrid({ books, emprestar, emprestimos }) {
  return (
    <section className="p-4">
      <h2 className="text-2xl font-bold mb-6 text-white">
        Nosso Catálogo
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {books.map((book) => (
          <BookCard
            key={book.id}
            book={book}
            emprestar={emprestar}
            emprestado={emprestimos.some(
              (item) => item.id === book.id
            )}
          />
        ))}
      </div>
    </section>
  );
}

export default BookGrid;