import { useState } from "react";


function ToDo() {
  const [tarefas, setTarefas] = useState([]);
  const [texto, setTexto] = useState("");

  function adicionarTarefa() {
    if (!texto.trim()) return;

    const novaTarefa = {
      id: Date.now(),
      texto: texto,
      concluida: false
    };

    setTarefas([...tarefas, novaTarefa]);
    setTexto("");
  }

  function removerTarefa(id) {
    const novaLista = tarefas.filter((t) => t.id !== id);
    setTarefas(novaLista);
  }

  function toggleTarefa(id) {
    const novaLista = tarefas.map((t) =>
      t.id === id ? { ...t, concluida: !t.concluida } : t
    );
    setTarefas(novaLista);
  }

  return (
    <div className="container">
      <h2>📝 Minhas Tarefas</h2>

      <div>
        <input
          type="text"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder="Digite uma tarefa..."
        />

        <button onClick={adicionarTarefa}>
          Adicionar
        </button>
      </div>

      <ul>
        {tarefas.map((t) => (
          <li key={t.id}>
            <span
              onClick={() => toggleTarefa(t.id)}
              style={{
                textDecoration: t.concluida ? "line-through" : "none",
                color: t.concluida ? "#888" : "#000",
                cursor: "pointer"
              }}
            >
              {t.texto}
            </span>

            <button onClick={() => removerTarefa(t.id)}>
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ToDo;