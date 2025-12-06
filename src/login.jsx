import React from 'react';
import './Login.css'; // Importante: isso faz o estilo funcionar!

const Login = () => {
  return (
    <div className="login-container-wrapper">
      <div className="login-card">
        
        {/* Lado Esquerdo - Marca */}
        <div className="brand-section">
          <h1>StockControl</h1>
          <p>Gerenciamento inteligente de entradas e saídas.</p>
        </div>

        {/* Lado Direito - Formulário */}
        <div className="form-section">
          <div className="form-content">
            <h2>Bem-vindo de volta</h2>
            <p className="text-muted">Insira suas credenciais para acessar.</p>

            <form>
              <div className="input-group">
                <span>👤</span>
                <input type="text" placeholder="Usuário" />
              </div>

              <div className="input-group">
                <span>🔒</span>
                <input type="password" placeholder="Senha" />
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <label><input type="checkbox" /> Lembrar de mim</label>
                <a href="#" style={{ color: '#7380ec' }}>Esqueceu a senha?</a>
              </div>

              <button type="button" className="btn-login">Entrar no Sistema</button>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Login;