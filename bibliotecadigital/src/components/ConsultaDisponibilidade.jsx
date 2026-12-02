import { useState } from "react";
import { Button } from "./ui/button";
import { consultarDisponibilidade } from "../lib/disponibilidade";
import { emit } from "../lib/eventBus";

function ConsultaDisponibilidade({ book }) {
  const [status, setStatus] = useState("parado");
  const [disponivel, setDisponivel] = useState(false);

  function consultar() {
    setStatus("consultando");
    consultarDisponibilidade(book).then((resultado) => {
      setDisponivel(resultado);
      setStatus("pronto");
      emit({ tipo: "consulta", texto: "Consulta concluída: " + book.title });
    });
  }

  return (
    <div className="mt-3">
      <Button
        variant="outline"
        className="w-full"
        onClick={consultar}
        disabled={status === "consultando"}
      >
        {status === "consultando" ? "Consultando..." : "Consultar disponibilidade"}
      </Button>

      {status === "pronto" && (
        <p
          className={
            disponivel
              ? "text-sm mt-2 text-green-600 dark:text-green-400"
              : "text-sm mt-2 text-red-600 dark:text-red-400"
          }
        >
          {disponivel ? "Disponível para empréstimo" : "Indisponível no momento"}
        </p>
      )}
    </div>
  );
}

export default ConsultaDisponibilidade;