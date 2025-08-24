document.addEventListener('DOMContentLoaded', function() {
    new Splide('#locations-carousel', {
        type: 'loop',
        perPage: 3,
        perMove: 1,
        gap: '30px',
        padding: '0',
        arrows: true,
        pagination: false,
        autoplay: false,
        focus: 'center',
        trimSpace: false,
        breakpoints: {
            1024: {
                perPage: 2,
                gap: '20px',
            },
            768: {
                perPage: 1,
                gap: '15px',
            }
        }
    }).mount();
});


document.addEventListener('DOMContentLoaded', function() {
    new Splide('#awards-carousel', {
        type: 'loop',
        perPage: 1,
        perMove: 1,
        gap: '20px',
        padding: '0',
        arrows: true,
        pagination: false,
        autoplay: true,
        interval: 4000,
        pauseOnHover: true,
        resetProgress: false,
        breakpoints: {
            768: {
                arrows: true,
                gap: '10px',
            }
        }
    }).mount();
});

// Navbar sticky al hacer scroll
window.addEventListener('scroll', function() {
  const navbar = document.getElementById('mainNavbar');
  if (window.scrollY > 100) {
    navbar.classList.add('fixed');
  } else {
    navbar.classList.remove('fixed');
  }
});

// Función para cambiar idioma
let currentLanguage = 'es'; // Idioma actual (español por defecto)

function toggleLanguage() {
  const langButtons = document.querySelectorAll('.lang-text');

  if (currentLanguage === 'es') {
    // Cambiar a inglés
    currentLanguage = 'en';
    langButtons.forEach(button => {
      if (button.closest('.btn-language')) {
        button.textContent = 'ES';
      } else {
        button.textContent = 'Español';
      }
    });

    // Aquí puedes agregar la lógica para cambiar el contenido de la página
    console.log('Cambiando a inglés...');
    // translateToEnglish(); // Función que implementarías para traducir el contenido

  } else {
    // Cambiar a español
    currentLanguage = 'es';
    langButtons.forEach(button => {
      if (button.closest('.btn-language')) {
        button.textContent = 'EN';
      } else {
        button.textContent = 'English';
      }
    });

    // Aquí puedes agregar la lógica para cambiar el contenido de la página
    console.log('Cambiando a español...');
    // translateToSpanish(); // Función que implementarías para traducir el contenido
  }

  // Agregar efecto visual al botón
  const buttons = document.querySelectorAll('.btn-language, .btn-language-mobile');
  buttons.forEach(button => {
    button.style.transform = 'scale(0.95)';
    setTimeout(() => {
      button.style.transform = '';
    }, 150);
  });
}

// Función para eliminar consentimiento de cookies
function eliminarConsentimientoCookies() {
  // Eliminar cookies relacionadas con el consentimiento
  const cookiesToDelete = [
    'cookie-consent',
    'cookie-preferences',
    'analytics-consent',
    'marketing-consent',
    'functional-consent'
  ];

  cookiesToDelete.forEach(cookieName => {
    // Eliminar cookie del dominio actual
    document.cookie = `${cookieName}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
    // Eliminar cookie del dominio con www
    document.cookie = `${cookieName}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=.tusanagustin.com;`;
    document.cookie = `${cookieName}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=tusanagustin.com;`;
  });

  // Limpiar localStorage relacionado con cookies
  const localStorageKeys = [
    'cookieConsent',
    'cookiePreferences',
    'analyticsConsent',
    'marketingConsent'
  ];

  localStorageKeys.forEach(key => {
    localStorage.removeItem(key);
  });

  // Limpiar sessionStorage relacionado con cookies
  const sessionStorageKeys = [
    'cookieConsent',
    'cookiePreferences'
  ];

  sessionStorageKeys.forEach(key => {
    sessionStorage.removeItem(key);
  });

  // Mostrar mensaje de confirmación
  alert('El consentimiento de cookies ha sido eliminado. La página se recargará para aplicar los cambios.');

  // Recargar la página para que los cambios tomen efecto
  window.location.reload();
}

function toggleLanguage() {
    const bandera = document.getElementById('bandera');
    const langText = document.querySelector('.lang-text');
        const langText2 = document.querySelector('.lang-text2');

  const bandera2 = document.getElementById('bandera2');
    if (langText.textContent === 'ES') {
      langText.textContent = 'EN';
            langText2.textContent = 'EN';

      bandera.src = 'uploads/estados-unidos-de-america.png'; // Cambia a la bandera de USA o la que uses para inglés
     
           bandera2.src = 'uploads/estados-unidos-de-america.png'; // Cambia a la bandera de USA o la que uses para inglés

      bandera.alt = 'Flag USA';
    } else {
      langText.textContent = 'ES';
            langText2.textContent = 'ES';

      bandera.src = 'uploads/colombia.png'; // Vuelve a la bandera de Colombia
            bandera2.src = 'uploads/colombia.png'; // Vuelve a la bandera de Colombia

      bandera.alt = 'Bandera Colombia';
    }
  }