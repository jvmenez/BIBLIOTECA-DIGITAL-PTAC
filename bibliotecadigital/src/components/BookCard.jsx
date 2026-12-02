import ConsultaDisponibilidade from "./ConsultaDisponibilidade";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";

function BookCard({ book, emprestar, emprestado }) {
  const { title, author, genre, pages, available } = book;

  return (
    <Card className="overflow-hidden">
      <CardContent className="p-4">
        <div className="bg-blue-100 dark:bg-blue-900 h-40 rounded-lg flex items-center justify-center mb-4">
          <span className="text-4xl">📚</span>
        </div>

        <h3 className="text-lg font-bold mb-2">
          {title}
        </h3>

        <p className="text-sm text-gray-500">
          Autor: {author}
        </p>

        <p className="text-sm text-gray-500">
          Gênero: {genre}
        </p>

        <p className="text-sm text-gray-500 mb-4">
          Páginas: {pages}
        </p>

        <Button
        
          className="w-full"
          onClick={() => emprestar(book)}
          disabled={!available || emprestado}
        >
          {emprestado
            ? "Emprestado"
            : available
            ? "Emprestar livro"
            : "Indisponível"}
        </Button>
      </CardContent>
    </Card>
  );
}

export default BookCard;