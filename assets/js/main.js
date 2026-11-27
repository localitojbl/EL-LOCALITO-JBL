
document.addEventListener('DOMContentLoaded', () => {

    // =================================
    // PANTALLA DE BIENVENIDA
    // =================================

    const welcomeScreen = document.getElementById('welcome-screen');

    if (welcomeScreen) {
        setTimeout(() => {
            welcomeScreen.remove();
        }, 2200);
    }


    // =================================
    // AÑO AUTOMÁTICO DEL FOOTER
    // =================================

    const year = document.getElementById('year');

    if (year) {
        year.textContent = new Date().getFullYear();
    }


    // =================================
    // MENÚ DE NAVEGACIÓN
    // =================================

    const toggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.nav');

    if (toggle && nav) {

        toggle.addEventListener('click', () => {

            const isOpen = nav.classList.toggle('open');

            toggle.setAttribute('aria-expanded', String(isOpen));
            toggle.textContent = isOpen ? '✕' : '☰';

        });

        nav.querySelectorAll('a').forEach(link => {

            link.addEventListener('click', () => {

                nav.classList.remove('open');

                toggle.setAttribute('aria-expanded', 'false');
                toggle.textContent = '☰';

            });

        });

    }


    


    // =================================
    // ENLACE DE FACEBOOK
    // =================================

    const facebookUrl = 'https://www.facebook.com/share/19q8hS7YmY/?mibextid=wwXIfr';
    const facebookLink = document.getElementById('facebook-link');

    if (facebookLink) {
        facebookLink.href = facebookUrl;
        facebookLink.target = '_blank';
        facebookLink.rel = 'noopener noreferrer';
    }


    // =================================
    // AMPLIAR FOTOGRAFÍAS DEL CATÁLOGO
    // =================================

    const productImages = document.querySelectorAll('.product-image img');

    const lightbox = document.createElement('div');

    lightbox.className = 'image-lightbox';

    lightbox.innerHTML = `
        <button class="lightbox-close" aria-label="Cerrar">&times;</button>
        <img src="" alt="Fotografía ampliada del producto">
    `;

    document.body.appendChild(lightbox);

    const enlargedImage = lightbox.querySelector('img');
    const closeButton = lightbox.querySelector('.lightbox-close');


    function closeLightbox() {

        lightbox.classList.remove('active');
        enlargedImage.src = '';

    }


    productImages.forEach(image => {

        image.addEventListener('click', () => {

            enlargedImage.src = image.src;
            enlargedImage.alt = image.alt;

            lightbox.classList.add('active');

        });

    });


    closeButton.addEventListener('click', closeLightbox);


    lightbox.addEventListener('click', event => {

        if (event.target === lightbox) {
            closeLightbox();
        }

    });


    document.addEventListener('keydown', event => {

        if (event.key === 'Escape') {
            closeLightbox();
        }

    });


    // =================================
    // DESPLEGAR CARACTERÍSTICAS
    // =================================

    const specButtons = document.querySelectorAll('.spec-toggle');

    specButtons.forEach(button => {

        button.addEventListener('click', () => {

            const specs = button.nextElementSibling;

            if (!specs || !specs.classList.contains('product-specs')) {
                return;
            }

            const isOpen = specs.classList.toggle('open');

            button.classList.toggle('active', isOpen);
            button.setAttribute('aria-expanded', String(isOpen));

            const symbol = button.querySelector('span');

            if (symbol) {
                symbol.textContent = isOpen ? '−' : '＋';
            }

        });

    });


    // =================================
    // ILUMINACIÓN DINÁMICA CON EL CURSOR
    // =================================

    const cards = document.querySelectorAll('.product-card');

    cards.forEach(card => {

        card.addEventListener('mousemove', event => {

            const rect = card.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);

        });

    });


    // =================================
    // ANIMACIÓN DE ENTRADA DEL CATÁLOGO
    // =================================

    const productCards = document.querySelectorAll('.product-card');

    if ('IntersectionObserver' in window) {

        const productObserver = new IntersectionObserver((entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    const card = entry.target;

                    card.classList.remove('animate-in');

                    void card.offsetWidth;

                    card.classList.add('animate-in');

                    observer.unobserve(card);

                }

            });

        }, {
            threshold: 0.15
        });

        productCards.forEach(card => {
            productObserver.observe(card);
        });

    } else {

        productCards.forEach(card => {
            card.classList.add('animate-in');
        });

    }
    
// =================================
// DESPLAZAMIENTO SUAVE PERSONALIZADO
// =================================

function desplazamientoSuave(destino, duracion = 900) {
    const inicio = window.scrollY;
    const distancia = destino - inicio;
    let tiempoInicio = null;

    function animar(tiempoActual) {
        if (tiempoInicio === null) {
            tiempoInicio = tiempoActual;
        }

        const progreso = Math.min(
            (tiempoActual - tiempoInicio) / duracion,
            1
        );

        // Efecto de aceleración y desaceleración
        const suavizado = 0.5 - Math.cos(Math.PI * progreso) / 2;

        window.scrollTo(
            0,
            inicio + distancia * suavizado
        );

        if (progreso < 1) {
            requestAnimationFrame(animar);
        }
    }

    requestAnimationFrame(animar);
}

// Aplicar a los enlaces internos
document.querySelectorAll('a[href^="#"]').forEach(enlace => {
    enlace.addEventListener('click', function(event) {
        const id = this.getAttribute('href');

        if (!id || id === '#') return;

        const destino = document.querySelector(id);

        if (!destino) return;

        event.preventDefault();

        const header = document.querySelector('.site-header');
        const alturaHeader = header ? header.offsetHeight : 0;

        const posicion =
            destino.getBoundingClientRect().top +
            window.scrollY -
            alturaHeader -
            15;

        desplazamientoSuave(posicion, 900);
    });
});

});
