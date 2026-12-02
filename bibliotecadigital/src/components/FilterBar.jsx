function FilterBar({ genres, generoAtivo, setGeneroAtivo }) {
  return (
    <div className="flex flex-wrap gap-3 p-4">

      {genres.map((genre) => (
        <button
          key={genre}
          onClick={() => setGeneroAtivo(genre)}
          aria-pressed={generoAtivo === genre}
          className={`px-4 py-2 rounded-lg transition hover:bg-blue-700 hover:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            generoAtivo === genre
              ? "bg-blue-600 text-white"
              : "bg-white text-gray-700 dark:bg-gray-800 dark:text-white"
          }`}
        >
          {genre}
        </button>
      ))}

    </div>
  );
}

export default FilterBar;