import { useState } from "react";

import { Button } from "./components/ui/button";

import ReservationForm from "./components/ReservationForm";
import Header from "./components/Header";
import FilterBar from "./components/FilterBar";
import BookGrid from "./components/BookGrid";
import LoanPanel from "./components/LoanPanel";
import Footer from "./components/Footer";
import ActivityPanel from "./components/ActivityPanel";
import { emit } from "./lib/eventBus";

import { books, genres } from "./data/books";

function App() {
  const [generoAtivo, setGeneroAtivo] = useState("Todos");
  const [emprestimos, setEmprestimos] = useState([]);
  const [temaEscuro, setTemaEscuro] = useState(false);

  const livrosFiltrados = generoAtivo === "Todos"
    ? books
    : books.filter((book) => book.genre === generoAtivo);

  function emprestar(book) {
    if (!book.available) return;

    setEmprestimos((anterior) => {
      const jaEmprestado = anterior.some(
        (item) => item.id === book.id
      );

      if (jaEmprestado) return anterior;

      return [...anterior, book];
    });
  }

  function devolver(id) {
    setEmprestimos((anterior) =>
      anterior.filter((book) => book.id !== id)
    );
  }

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        temaEscuro
          ? "dark bg-gray-900 text-white"
          : "bg-gray-100 text-gray-900"
      }`}
    >

      <div className="flex justify-end px-4 pt-4">
        <Button
          variant="outline"
          onClick={() => setTemaEscuro(!temaEscuro)}
          className="bg-white text-gray-900 dark:bg-gray-800 dark:text-white"
        >
          {temaEscuro ? "☀️ Tema claro" : "🌙 Tema escuro"}
        </Button>
      </div>

      <Header totalEmprestimos={emprestimos.length} />

      <main className="max-w-6xl mx-auto">

        <FilterBar
          genres={genres}
          generoAtivo={generoAtivo}
          setGeneroAtivo={setGeneroAtivo}
        />

        <BookGrid
          books={livrosFiltrados}
          emprestar={emprestar}
          emprestimos={emprestimos}
        />

        <LoanPanel
          emprestimos={emprestimos}
          devolver={devolver}
        />

        <ReservationForm />

      </main>

      <Footer />

    </div>
  );
}

export default App;