import { useEffect, useState } from "react";
import { subscribe } from "../lib/eventBus";

function ActivityPanel() {
  const [atividades, setAtividades] = useState([]);

  useEffect(() => {
    const cancelar = subscribe((evento) => {
      setAtividades((anterior) => [evento, ...anterior].slice(0, 5));
    });

    return cancelar;
  }, []);

  return (
    <section className="mt-8">
      <h2 className="text-2xl font-bold mb-4">Atividade recente</h2>

      {atividades.length === 0 ? (
        <p className="text-gray-500">Nenhuma atividade ainda.</p>
      ) : (
        <ul className="space-y-2">
          {atividades.map((atividade, indice) => (
            <li
              key={indice}
              className="bg-white dark:bg-gray-800 p-3 rounded-lg shadow text-sm"
            >
              {atividade.texto}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default ActivityPanel;