function LoanPanel({ emprestimos, devolver }) {
  return (
    <section className="p-4 mt-6">

      <h2 className="text-2xl font-bold mb-4 dark:text-white">
        Empréstimos ativos ({emprestimos.length})
      </h2>

      {emprestimos.length === 0 ? (
        <p className="text-gray-500 dark:text-gray-300">
          Nenhum livro emprestado.
        </p>
      ) : (
        <div className="space-y-3">

          {emprestimos.map((book) => (
            <div
              key={book.id}
              className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow flex justify-between items-center"
            >
              <div>
                <h3 className="font-bold dark:text-white">
                  {book.title}
                </h3>

                <p className="text-sm text-gray-500">
                  {book.author}
                </p>
              </div>

              <button
                onClick={() => devolver(book.id)}
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
              >
                Devolver
              </button>

            </div>
          ))}

        </div>
      )}

    </section>
  );
}

export default LoanPanel;