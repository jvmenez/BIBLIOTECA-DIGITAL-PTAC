import Header from "./components/Header";
import BookGrid from "./components/BookGrid";
import Footer from "./components/Footer";
import { books } from "./data/books";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900">

      <Header />

      <main className="max-w-6xl mx-auto">
        <BookGrid books={books} />
      </main>

      <Footer />

    </div>
  );
}

export default App;