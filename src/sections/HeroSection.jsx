import React, { useEffect, useRef } from 'react';
import './HeroTicker.css'; 

function HeroTicker() {
  // 1. Creamos una 'ref' para apuntar al contenedor principal de las líneas
  const tickerContainerRef = useRef(null); 
  let scrollTimer = null; // Variable para controlar el timer

  // 2. Definimos el contenido del texto, con el <span> para "MÍ"
  const textContent = (
    <>
      <span>SOBRE <span className="white-text">MÍ</span></span>
      <span>SOBRE <span className="white-text">MÍ</span></span>
      <span>SOBRE <span className="white-text">MÍ</span></span>
      <span>SOBRE <span className="white-text">MÍ</span></span>
      <span>SOBRE <span className="white-text">MÍ</span></span>
    </>
  );

  // 3. Este 'useEffect' maneja la lógica del scroll
  useEffect(() => {
    
    // Esta es la función que se ejecuta cada vez que mueves la rueda del mouse
    const handleWheel = (event) => {
      // Preguntamos si el contenedor existe Y si estás haciendo scroll hacia abajo (deltaY > 0)
      if (tickerContainerRef.current && event.deltaY > 0) {
        
        // Si es así, cambiamos la variable CSS '--ticker-speed' a '5s' (rápido)
        tickerContainerRef.current.style.setProperty('--ticker-speed', '5s');
        
        // Reiniciamos el timer
        clearTimeout(scrollTimer);
        
        // Creamos un nuevo timer que...
        scrollTimer = setTimeout(() => {
          // ...después de 150ms de inactividad, vuelve a poner la velocidad en '20s' (normal)
          if (tickerContainerRef.current) {
            tickerContainerRef.current.style.setProperty('--ticker-speed', '20s');
          }
        }, 150); 
      }
    };

    // Guardamos el elemento del DOM en una variable
    const containerElement = tickerContainerRef.current;
    
    // Añadimos el "detector de eventos" (listener) al contenedor
    if (containerElement) {
      // { passive: true } es una optimización para el rendimiento del scroll
      containerElement.addEventListener('wheel', handleWheel, { passive: true });
    }

    // Esta función de 'return' es la limpieza. Se ejecuta cuando el componente "muere"
    return () => {
      if (containerElement) {
        containerElement.removeEventListener('wheel', handleWheel);
      }
      clearTimeout(scrollTimer); // Limpiamos el timer si el componente se destruye
    };
  }, []); // El '[]' vacío significa: "Ejecuta esta lógica solo una vez, cuando el componente nace"

  // 4. Este es el HTML (JSX) que se renderiza
  return (
    <section className="ticker-section">
      {/* Aquí aplicamos la 'ref' al contenedor de las líneas.
        Cualquier variable CSS que cambiemos en 'tickerContainerRef'
        afectará a todo lo que esté dentro.
      */}
      <div className="ticker-lines-container" ref={tickerContainerRef}> 
        
        {/* Línea de Arriba (Derecha) */}
        <div className="ticker-wrap top-line"> 
          <div className="ticker-move">
            {textContent}
            {textContent}
          </div>
        </div>
        
        {/* Línea de Abajo (Izquierda) */}
        <div className="ticker-wrap bottom-line"> 
          <div className="ticker-move">
            {textContent}
            {textContent}
          </div>
        </div>

      </div>
    </section>
  );
}

export default HeroTicker;
