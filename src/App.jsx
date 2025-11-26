import { useState, useEffect } from 'react';
import SplashScreen from './components/SplashScreen';
import Header from './components/Header';
import HeroTicker from './sections/HeroTicker';
import Lanyard from './components/3D/Lanyard';
import './App.css';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [animationFinished, setAnimationFinished] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  // Cuando termina la animación del SplashScreen
  const handleAnimationComplete = () => {
    setAnimationFinished(true);
  };

  // Espera 3s después de que terminó la animación para iniciar salida
  useEffect(() => {
    if (animationFinished) {
      const timer = setTimeout(() => {
        setIsExiting(true);
      }, 3000); // 3 segundos
      return () => clearTimeout(timer);
    }
  }, [animationFinished]);

  // Espera 1s más y ya muestra la página normal
  useEffect(() => {
    if (isExiting) {
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, 1000); // 1 segundo
      return () => clearTimeout(timer);
    }
  }, [isExiting]);

  return (
    <>
      {isLoading ? (
        <SplashScreen
          onAnimationComplete={handleAnimationComplete}
          isExiting={isExiting}
        />
      ) : (
        <>
          {/* NAVBAR FIJO ARRIBA */}
          <header className="main-header">
            <Header />
          </header>

          {/* CONTENIDO PRINCIPAL SCROLLEABLE */}
          <main className="page-canvas">

            {/* ====== SECCIÓN 1: HERO / TICKER ======
                Aquí vive el Lanyard.
                Se queda en esta sección porque lo posicionamos absoluto
                dentro de esta sección, NO fixed en toda la pantalla.
            */}
            <section className="ticker-section">
              {/* Texto / animación tuya */}
              <HeroTicker />

              {/* Lanyard "anclado" a la sección hero */}
              <div className="lanyard-section-scope">
                <div className="lanyard-wrapper">
                  <Lanyard
                    position={[0, 0, 20]}
                    gravity={[0, -40, 0]}
                  />
                </div>
              </div>
            </section>

            {/* ====== SECCIÓN 2: SOBRE MÍ ====== */}
            <section className="section-block section-about">
              <div className="section-inner">
                <h2 className="section-title">Sobre mí</h2>
                <p className="section-text">
                  Soy un desarrollador y estudiante apasionado por la tecnología,
                  el diseño y el comercio internacional. Me gusta crear experiencias
                  digitales con propósito y estilo.
                </p>
              </div>
            </section>

            {/* ====== SECCIÓN 3: HABILIDADES ====== */}
            <section className="section-block section-skills">
              <div className="section-inner">
                <h2 className="section-title">Habilidades</h2>
                <p className="section-text">
                  Frontend (React, animaciones, 3D), Backend (Node.js),
                  Comercio Exterior, Branding.
                </p>
              </div>
            </section>

            {/* ====== SECCIÓN 4: PROYECTOS ====== */}
            <section className="section-block section-projects">
              <div className="section-inner">
                <h2 className="section-title">Proyectos</h2>
                <p className="section-text">
                  ExportaPro, AgroConecta, Sistema de Licencias Chincheros,
                  Portafolio Personal...
                </p>
              </div>
            </section>

            {/* ====== SECCIÓN 5: CONTACTO ====== */}
            <section className="section-block section-contact">
              <div className="section-inner">
                <h2 className="section-title">Contacto</h2>
                <p className="section-text">
                  ¿Quieres colaborar o tienes una idea interesante?
                  Escríbeme.
                </p>
              </div>
            </section>

          </main>
        </>
      )}
    </>
  );
}

export default App;
