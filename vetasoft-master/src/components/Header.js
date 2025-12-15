import React, { useState } from 'react';

const Header = ({ currentSection, showSection, isLoggedIn, currentUser, onLogout }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const handleNavClick = (section) => {
    showSection(section);
    setMenuOpen(false); 
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="header-top">
          <div className="logo" onClick={() => isLoggedIn && handleNavClick('dashboard')} style={{ cursor: isLoggedIn ? 'pointer' : 'default' }}>
            🐾 Vetasoft
          </div>
          
          {/* Botón hamburguesa - solo visible en móvil */}
          <button 
            className={`hamburger ${menuOpen ? 'active' : ''}`}
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          {/* Botones de autenticación - siempre visibles en desktop */}
          {!isLoggedIn ? (
            <div className="auth-buttons desktop-only">
              <button
                className="btn btn-primary"
                onClick={() => handleNavClick('auth')}
              >
                👤 Ingresar
              </button>
            </div>
          ) : (
            <div className="auth-buttons desktop-only">
              <span className="user-welcome">
                Bienvenido, <strong>{currentUser?.name || 'Usuario'}</strong>
              </span>
              <button className="btn btn-danger" onClick={onLogout}>
                🚪 Salir
              </button>
            </div>
          )}
        </div>

        {/* Navegación - visible en desktop, oculta en móvil hasta que se abra */}
        {isLoggedIn && (
          <nav className={`nav-buttons ${menuOpen ? 'open' : ''}`}>
            <div className="menu-section">
              <button 
                className={`btn ${currentSection === 'dashboard' ? 'btn-primary' : 'btn-secondary'}`} 
                onClick={() => handleNavClick('dashboard')}
              >
                📊 Dashboard
              </button>
              <button 
                className={`btn ${currentSection === 'home' ? 'btn-primary' : 'btn-secondary'}`} 
                onClick={() => handleNavClick('home')}
              >
                🏠 Inicio
              </button>
              <button 
                className={`btn ${currentSection === 'pets' ? 'btn-primary' : 'btn-secondary'}`} 
                onClick={() => handleNavClick('pets')}
              >
                🐕 Mascotas
              </button>
              <button 
                className={`btn ${currentSection === 'adoptions' ? 'btn-primary' : 'btn-secondary'}`} 
                onClick={() => handleNavClick('adoptions')}
              >
                ❤️ Adopciones
              </button>
              <button 
                className={`btn ${currentSection === 'appointments' ? 'btn-primary' : 'btn-secondary'}`} 
                onClick={() => handleNavClick('appointments')}
              >
                📅 Citas
              </button>
              <button 
                className={`btn ${currentSection === 'medical' ? 'btn-primary' : 'btn-secondary'}`} 
                onClick={() => handleNavClick('medical')}
              >
                📋 H. Clínica
              </button>
              <button 
                className={`btn ${currentSection === 'Donaciones' ? 'btn-primary' : 'btn-secondary'}`} 
                onClick={() => handleNavClick('Donaciones')}
              >
                💰 Donaciones
              </button>
            </div>
            
            {/* Botones de auth en móvil - dentro del menú */}
            <div className="auth-buttons mobile-only">
              <span className="user-welcome">
                Bienvenido, <strong>{currentUser?.name || 'Usuario'}</strong>
              </span>
              <button className="btn btn-danger" onClick={onLogout}>
                🚪 Salir
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;