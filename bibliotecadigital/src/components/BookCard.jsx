function BookCard({ book }) {
  const { title, author, genre, pages, available } = book;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow hover:shadow-lg transition group">

      <div className="bg-blue-100 dark:bg-blue-900 h-40 rounded-lg flex items-center justify-center mb-4 group-hover:scale-105 transition">
        <span className="text-4xl font-bold text-blue-700 dark:text-blue-200">
          {title.charAt(0)}
        </span>
      </div>

      <h2 className="text-lg font-bold text-gray-800 dark:text-white">
        {title}
      </h2>

      <p className="text-gray-600 dark:text-gray-300">
        {author}
      </p>

      <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
        Gênero: {genre}
      </p>

      <p className="text-sm text-gray-500 dark:text-gray-400">
        Páginas: {pages}
      </p>

      <p className={available ? "text-green-600 mt-2" : "text-red-600 mt-2"}>
        {available ? "Disponível" : "Indisponível"}
      </p>

    </div>
  );
}

export default BookCard;