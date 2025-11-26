import React from 'react';

// Este es tu nuevo componente. Es una "pieza de Lego"
// que solo se preocupa de mostrar la barra de redes sociales.
// No necesita 'useState' o 'useEffect' porque solo muestra información.
function SocialSidebar() {
  return (
    <aside className="social-sidebar">
      <div className="social-sidebar-trigger"></div>

      <a
        href="https://github.com/tu-usuario"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub"
      >
        <i className='bx bxl-github'></i>
      </a>

      <a
        href="https://linkedin.com/in/tu-usuario"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn"
      >
        <i className='bx bxl-linkedin-square'></i>
      </a>

      <a
        href="https://instagram.com/tu-usuario"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram"
      >
        <i className='bx bxl-instagram-alt'></i>
      </a>

      <a
        href="https://facebook.com/tu-usuario"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Facebook"
      >
        <i className='bx bxl-facebook-square'></i>
      </a>

      <a
        href="https://wa.me/TUNUMERODECELULAR"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
      >
        <i className='bx bxl-whatsapp'></i>
      </a>
    </aside>
  );
}

// Lo exportamos para que App.jsx pueda importarlo
export default SocialSidebar;
