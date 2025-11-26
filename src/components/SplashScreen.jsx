import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';

import SplitText from '../SplitText';
import TextType from './TextType';
import Particles from '../Particles';
import Robot from '../Robot';
import './SplashScreen.css';

function SplashScreen({ onAnimationComplete, isExiting }) {
  // Refs para animar los íconos sociales
  const iconsRef = useRef([]);

  // 🔹 Cuando termina la animación del nombre
  const handleNameAnimationComplete = () => {
    onAnimationComplete?.();

    gsap.fromTo(
      iconsRef.current,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: 'power2.out',
        stagger: 0.2
      }
    );
  };

  // 🔹 Al montar, los íconos inician invisibles
  useEffect(() => {
    gsap.set(iconsRef.current, { opacity: 0, y: 20 });
  }, []);

  return (
    <div className={`splash-screen ${isExiting ? 'exiting' : ''}`}>
      {/* 🌌 Fondo de partículas (ahora con movimiento por defecto, sin mouse) */}
      <div className="rays-layer" aria-hidden="true">
        <Particles
          className="custom-particles"
          style={{ position: 'absolute', inset: 0 }}
          particleColors={['#ffffff', '#ffffff']}
          particleCount={200}
          particleSpread={10}
          speed={0.1}                // 🔹 movimiento natural suave
          particleBaseSize={100}
          moveParticlesOnHover={false} // 🔹 NO sigue al mouse
          alphaParticles={false}
          disableRotation={false}     // 🔹 mantiene su rotación natural
        />
      </div>

      {/* 🌟 Contenido central */}
      <div className="splash-content">
        {/* 🤖 Robot */}
        <div className="robot-container">
          <Robot />
        </div>

        {/* 🩵 Nombre animado letra por letra */}
        <SplitText
          text="JOSE MANUEL MEJIA MEDINA"
          className="splash-name text-2xl font-semibold text-center"
          tag="h1"
          delay={100}
          duration={0.6}
          ease="power3.out"
          splitType="chars"
          from={{ opacity: 0, y: 40 }}
          to={{ opacity: 1, y: 0 }}
          threshold={0.1}
          rootMargin="-100px"
          textAlign="center"
          onLetterAnimationComplete={handleNameAnimationComplete}
        />

        {/* 📧 Contacto y redes */}
        <div className="contact-info">
          <TextType
            as="p"
            className="email"
            text={['Jose.1manuel2k@gmail.com']}
            typingSpeed={100}
            loop={false}
            initialDelay={1000}
          />

          {/* 🌐 Íconos sociales con animación GSAP */}
          <div className="social-icons">
            <a
              ref={el => (iconsRef.current[0] = el)}
              href="https://github.com/tu-usuario"
              target="_blank"
              rel="noopener noreferrer"
              title="GitHub"
            >
              <i className="bx bxl-github"></i>
            </a>

            <a
              ref={el => (iconsRef.current[1] = el)}
              href="https://linkedin.com/in/tu-usuario"
              target="_blank"
              rel="noopener noreferrer"
              title="LinkedIn"
            >
              <i className="bx bxl-linkedin-square"></i>
            </a>

            <a
              ref={el => (iconsRef.current[2] = el)}
              href="https://instagram.com/tu-usuario"
              target="_blank"
              rel="noopener noreferrer"
              title="Instagram"
            >
              <i className="bx bxl-instagram-alt"></i>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SplashScreen;
