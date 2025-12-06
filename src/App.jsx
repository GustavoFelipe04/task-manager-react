import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';

// Importando as páginas
import Home from './pages/home';
import Dashboard from './pages/Dashboard';
import NovaTarefa from './pages/NovaTarefa';
import { TodasTarefas, Concluidas } from './pages/Listas';

// Componentes simples
const Login = () => <div className="page-container"><h2>Login</h2></div>;
const Sobre = () => <div className="page-container"><h2>Sobre</h2></div>;

function App() {
  const [tarefas, setTarefas] = useState([
    { id: 1, texto: 'Projeto React', concluida: false },
    { id: 2, texto: 'Estudar CSS', concluida: true }
  ]);

  const adicionarTarefa = (texto) => {
    setTarefas([...tarefas, { id: Date.now(), texto, concluida: false }]);
  };

  const toggleTarefa = (id) => {
    setTarefas(tarefas.map(t => t.id === id ? { ...t, concluida: !t.concluida } : t));
  };

  return (
    <Router>
      <div className="app-layout">
        {/* --- MENU LATERAL (Igual da foto) --- */}
        <nav className="sidebar">
          {/* Você pode colocar uma logo aqui se tiver */}
          <div className="sidebar-header">
            <h3>TaskManager</h3>
          </div>
          
          <ul className="nav-links">
            <li><Link to="/">🏠 Home</Link></li>
            <li><Link to="/dashboard">📊 Dashboard</Link></li>
            <li><Link to="/nova">➕ Nova Tarefa</Link></li>
            <li><Link to="/todas">📝 Minhas Tarefas</Link></li>
            <li><Link to="/concluidas">✅ Concluídas</Link></li>
            <li><Link to="/sobre">ℹ️ Sobre</Link></li>
          </ul>
          
          <div className="logout-section">
             <Link to="/login" className="logout-btn">🚪 Sair</Link>
          </div>
        </nav>

        {/* --- CONTEÚDO PRINCIPAL --- */}
        <main className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard tarefas={tarefas} />} />
            <Route path="/nova" element={<NovaTarefa adicionarTarefa={adicionarTarefa} />} />
            <Route path="/todas" element={<TodasTarefas tarefas={tarefas} toggleTarefa={toggleTarefa} />} />
            <Route path="/concluidas" element={<Concluidas tarefas={tarefas} />} />
            <Route path="/sobre" element={<Sobre />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;