function Header({ totalEmprestimos }) {
  return (
    <header className="bg-blue-700 text-white p-5">

      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3">

        <div>
          <h1 className="text-2xl font-bold">
            Biblioteca Digital
          </h1>

          <p className="hidden sm:inline text-blue-100">
            Seu espaço de leitura
          </p>
        </div>

        <p className="font-semibold">
          Empréstimos ({totalEmprestimos})
        </p>

      </div>

    </header>
  );
}

export default Header;