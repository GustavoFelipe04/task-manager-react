import React from 'react';

const Dashboard = ({ tarefas }) => {
  const total = tarefas.length;
  const concluidas = tarefas.filter(t => t.concluidas).length;
  const pendentes = total - concluidas;

  return (
    <div className="page-container">
      <h2>📊 Visão Geral</h2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        <div style={{ background: '#e3f2fd', padding: '20px', borderRadius: '8px' }}>
          <h3>Total de Tarefas</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>{total}</p>
        </div>
        <div style={{ background: '#e8f5e9', padding: '20px', borderRadius: '8px' }}>
          <h3>Pendentes</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2ecc71' }}>{pendentes}</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;