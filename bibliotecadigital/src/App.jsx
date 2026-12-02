import { useState } from "react";

import Header from "./components/Header";
import FilterBar from "./components/FilterBar";
import BookGrid from "./components/BookGrid";
import Footer from "./components/Footer";

import { books, genres } from "./data/books";

function App() {
  const [generoAtivo, setGeneroAtivo] = useState("Todos");

  const livrosFiltrados = generoAtivo === "Todos"
    ? books
    : books.filter((book) => book.genre === generoAtivo);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900">

      <Header />

      <main className="max-w-6xl mx-auto">

        <FilterBar
          genres={genres}
          generoAtivo={generoAtivo}
          setGeneroAtivo={setGeneroAtivo}
        />

        <BookGrid books={livrosFiltrados} />

      </main>

      <Footer />

    </div>
  );
}

export default App;