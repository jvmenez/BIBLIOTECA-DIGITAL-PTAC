import { useState } from "react";
import { emit } from "../lib/eventBus";
import { Input } from "./ui/input";
import { Button } from "./ui/button";

function ReservationForm() {
  const [email, setEmail] = useState("");
  const [erro, setErro] = useState("");
  const [mensagem, setMensagem] = useState("");

  function reservar(event) {
    event.preventDefault();

    const emailLimpo = email.trim();
    const arroba = emailLimpo.indexOf("@");

    if (
      arroba === -1 ||
      emailLimpo.indexOf(".", arroba) === -1
    ) {
      setErro("Digite seu e-mail para continuar.");
      setMensagem("");
      return;
    }

    setErro("");
    setMensagem("Reserva solicitada com sucesso!");

    emit({
      tipo: "reserva",
      texto: `Reserva solicitada pelo e-mail: ${emailLimpo}`,
    });

    setEmail("");
  }

  return (
    <section className="p-4 mt-6">
      <h2 className="text-2xl font-bold mb-4 dark:text-white">
        Reservar um livro
      </h2>

      <form onSubmit={reservar} className="space-y-3">
        <Input
          type="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            setErro("");
            setMensagem("");
          }}
          placeholder="Digite seu e-mail"
          className="p-3 dark:bg-gray-800 dark:text-white"
        />

        {erro && <p className="text-red-600">{erro}</p>}

        {mensagem && <p className="text-green-600">{mensagem}</p>}

        <Button
          type="submit"
          className="bg-blue-600 text-white hover:bg-blue-700"
        >
          Solicitar reserva
        </Button>
      </form>
    </section>
  );
}

export default ReservationForm;