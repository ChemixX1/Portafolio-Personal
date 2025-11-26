import React, { useEffect, useRef } from 'react';
import './HeroTicker.css'; // Asegúrate de que tu CSS esté enlazado

function HeroTicker() {
  const containerRef = useRef(null);
  const topMoveRef = useRef(null);
  const bottomMoveRef = useRef(null);
  const reqRef = useRef(null); // Referencia para el requestAnimationFrame

  // Velocidad actual (suavizada) y velocidad objetivo
  const speedRef = useRef(0);      // px/ms actual
  const targetSpeedRef = useRef(0);  // px/ms objetivo

  // Offsets (posición) independientes para cada línea
  const topOffsetRef = useRef(0);
  const botOffsetRef = useRef(0);

  // Bloque base de texto
  const unit = (
    <>
      <span>ABOUT <span className="white-text">ME</span></span>
      <span>ABOUT <span className="white-text">ME</span></span>
      <span>ABOUT <span className="white-text">ME</span></span>
      <span>ABOUT <span className="white-text">ME</span></span>
      <span>ABOUT <span className="white-text">ME</span></span>
    </>
  );

  // Creamos media cinta larga (20 unidades)
  const REPEAT_HALF = 20;
  const halfBlock = [];
  for (let i = 0; i < REPEAT_HALF; i++) {
    // Usamos 'key' para que React no se queje (aunque aquí no sea crítico)
    halfBlock.push(<React.Fragment key={i}>{unit}</React.Fragment>);
  }

  // Cinta completa = mitad A + mitad B (clon)
  const renderStrip = (
    <>
      <span className="__chunkA">
        {halfBlock}
      </span>
      <span className="__chunkB">
        {halfBlock}
      </span>
    </>
  );

  useEffect(() => {
    // Referencias a los elementos del DOM
    const topEl = topMoveRef.current;
    const botEl = bottomMoveRef.current;
    if (!topEl || !botEl) return;

    // 1. Quitamos animación CSS para que no pelee con JS
    topEl.style.animation = 'none';
    botEl.style.animation = 'none';

    // Hallar las mitades A (idénticas a B)
    const topChunkA = topEl.querySelector('.__chunkA');
    const botChunkA = botEl.querySelector('.__chunkA');

    // 2. Medir el ancho repetible exacto (una mitad)
    let topChunkW = topChunkA ? topChunkA.getBoundingClientRect().width : topEl.scrollWidth / 2;
    let botChunkW = botChunkA ? botChunkA.getBoundingClientRect().width : botEl.scrollWidth / 2;

    // Truco: Iniciar el offset ya desplazado para evitar el "salto" inicial
    topOffsetRef.current = -topChunkW * 0.5;
    botOffsetRef.current = -botChunkW * 0.5;

    let last = performance.now(); // Tiempo del último frame

    // 3. El bucle de animación (60fps)
    const animate = (now) => {
      const dt = now - last; // Delta Time (tiempo desde el último frame)
      last = now;

      // Suavizado (Lerping) hacia la velocidad objetivo
      speedRef.current += (targetSpeedRef.current - speedRef.current) * 0.12;

      // Mover arriba en sentido +, abajo en sentido -
      topOffsetRef.current += speedRef.current * dt;
      botOffsetRef.current -= speedRef.current * dt;

      // ¡EL ARREGLO DEL BUG DE "SERPIENTE"!
      // Wrap circular usando módulo (%) para un bucle infinito
      topOffsetRef.current = topOffsetRef.current % topChunkW;
      botOffsetRef.current = botOffsetRef.current % botChunkW;

      // Aplicar el transform al DOM
      topEl.style.transform = `translateX(${topOffsetRef.current}px) translateZ(0)`;
      botEl.style.transform = `translateX(${botOffsetRef.current}px) translateZ(0)`;

      // Solicitar el siguiente frame
      reqRef.current = requestAnimationFrame(animate);
    };

    // Iniciar el bucle de animación
    reqRef.current = requestAnimationFrame(animate);

    // 4. Listener de la rueda del mouse
    let slowTimer;
    const onWheel = (e) => {
      // --- ¡AQUÍ ESTÁ TU CAMBIO! ---
      // Aumentamos la velocidad objetivo de 0.12 a 0.30
      targetSpeedRef.current = e.deltaY > 0 ? 0.30 : -0.30;

      // Timer para volver a la velocidad lenta (inercia)
      clearTimeout(slowTimer);
      slowTimer = setTimeout(() => {
        const dir = Math.sign(targetSpeedRef.current) || Math.sign(speedRef.current) || 1;
        targetSpeedRef.current = 0.06 * dir; // Velocidad de inercia
      }, 180);
    };

    // Escuchar el scroll en CUALQUIER PARTE de la ventana
    window.addEventListener('wheel', onWheel, { passive: true });

    // 5. Velocidad base inicial suave (inercia)
    targetSpeedRef.current = 0.06;

    // 6. Handle resize (para recalcular anchos)
    const onResize = () => {
      topChunkW = topChunkA ? topChunkA.getBoundingClientRect().width : topEl.scrollWidth / 2;
      botChunkW = botChunkA ? botChunkA.getBoundingClientRect().width : botEl.scrollWidth / 2;
      // Re-centrar al medio del loop después del resize
      topOffsetRef.current = -topChunkW * 0.5;
      botOffsetRef.current = -botChunkW * 0.5;
    };
    window.addEventListener('resize', onResize);

    // 7. Limpieza (cuando el componente se "muere")
    return () => {
      cancelAnimationFrame(reqRef.current);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('resize', onResize);
      clearTimeout(slowTimer);
    };
  }, []); // El '[]' vacío significa: "Ejecuta esto solo una vez"

  // 8. El JSX que se renderiza
  return (
    <section className="ticker-section">
      <div className="ticker-lines-container" ref={containerRef}>

        {/* Línea de arriba */}
        <div className="ticker-wrap top-line">
          <div className="ticker-move" ref={topMoveRef}>
            {renderStrip}
          </div>
        </div>

        {/* Línea de abajo */}
        <div className="ticker-wrap bottom-line">
          <div className="ticker-move" ref={bottomMoveRef}>
            {renderStrip}
          </div>
        </div>

      </div>
    </section>
  );
}

export default HeroTicker;

