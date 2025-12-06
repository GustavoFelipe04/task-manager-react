import React from 'react';

// Componente para listar TUDO
export const TodasTarefas = ({ tarefas, toggleTarefa }) => {
  return (
    <div className="page-container">
      <h2>📝 Minhas Tarefas</h2>
      {tarefas.length === 0 ? <p>Nenhuma tarefa cadastrada.</p> : (
        <div>
          {tarefas.map(tarefa => (
            <div key={tarefa.id} className={`task-item ${tarefa.concluida ? 'done' : ''}`}>
              <span>{tarefa.texto}</span>
              <button 
                onClick={() => toggleTarefa(tarefa.id)}
                style={{ 
                  background: tarefa.concluida ? '#f1c40f' : '#27ae60', 
                  fontSize: '0.8rem',
                  padding: '5px 10px'
                }}
              >
                {tarefa.concluida ? 'Desmarcar' : 'Concluir'}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// Componente só para as CONCLUÍDAS
export const Concluidas = ({ tarefas }) => {
  const finalizadas = tarefas.filter(t => t.concluida);

  return (
    <div className="page-container">
      <h2>✅ Tarefas Concluídas</h2>
      {finalizadas.length === 0 ? <p>Nenhuma tarefa concluída ainda.</p> : (
        <ul>
          {finalizadas.map(tarefa => (
            <li key={tarefa.id} className="task-item" style={{ color: '#27ae60' }}>
              {tarefa.texto}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};