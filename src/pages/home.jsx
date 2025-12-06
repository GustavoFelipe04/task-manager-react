import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  // Estilo local para o Card Branco do topo
  const welcomeCardStyle = {
    backgroundColor: 'white',
    padding: '40px',
    borderRadius: '15px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
    marginBottom: '50px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    justifyContent: 'center'
  };

  const titleStyle = {
    fontSize: '2.5rem',
    color: '#2c3e50',
    marginBottom: '20px',
    fontWeight: '700'
  };

  const buttonStyle = {
    backgroundColor: '#1a1a1a', // Botão preto igual da foto
    color: 'white',
    padding: '12px 30px',
    borderRadius: '8px',
    border: 'none',
    fontSize: '1rem',
    cursor: 'pointer',
    fontWeight: 'bold'
  };

  // Estilo para os ícones flutuantes
  const iconContainerStyle = {
    display: 'flex',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginTop: '40px'
  };

  const iconBoxStyle = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    transition: 'transform 0.3s'
  };

  // Ícone simulando 3D com sombra (drop-shadow)
  const iconStyle = {
    fontSize: '5rem', 
    filter: 'drop-shadow(0 10px 10px rgba(0,0,0,0.2))',
    marginBottom: '10px'
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
      
      {/* Banner de Bem-vindo */}
      <div style={welcomeCardStyle}>
        <h1 style={titleStyle}>Bem-vindo ao TaskManager</h1>
        <Link to="/nova">
          <button style={buttonStyle}>Começar</button>
        </Link>
      </div>

      {/* Ícones Grandes (Simulando o visual da foto) */}
      <div style={iconContainerStyle}>
        
        {/* Ícone 1 */}
        <div style={iconBoxStyle}>
          {/* Se tiver a imagem original, troque o <span> abaixo por <img src={suaImagem} /> */}
          <span style={{...iconStyle, color: '#2ecc71'}}>📋</span> 
        </div>

        {/* Ícone 2 */}
        <div style={iconBoxStyle}>
          <span style={{...iconStyle, color: '#3498db'}}>👥</span>
        </div>

        {/* Ícone 3 */}
        <div style={iconBoxStyle}>
          <span style={{...iconStyle, color: '#9b59b6'}}>📊</span>
        </div>

        {/* Ícone 4 */}
        <div style={iconBoxStyle}>
          <span style={{...iconStyle, color: '#95a5a6'}}>📂</span>
        </div>

      </div>
    </div>
  );
};

export default Home;