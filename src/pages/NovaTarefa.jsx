import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const NovaTarefa = ({ adicionarTarefa }) => {
  const [texto, setTexto] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!texto) return;
    
    adicionarTarefa(texto);
    navigate('/todas'); // Redireciona para a lista após adicionar
  };

  return (
    <div className="page-container">
      <h2>✨ Adicionar Nova Tarefa</h2>
      <form onSubmit={handleSubmit}>
        <input 
          type="text" 
          placeholder="O que você precisa fazer?" 
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
        />
        <button type="submit">Salvar Tarefa</button>
      </form>
    </div>
  );
};

export default NovaTarefa;