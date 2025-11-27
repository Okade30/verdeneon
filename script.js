document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. BUSCADOR DE PRODUCTOS ---
    const searchInput = document.getElementById('searchInput');
    const cards = document.querySelectorAll('.product-card');
    const noResultsMessage = document.getElementById('noResults');

    if(searchInput) {
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase().trim();
            let hasResults = false;

            cards.forEach(card => {
                // Si es la tarjeta de "Próximamente", no la filtramos (o la ocultamos, según gusto)
                if(card.classList.contains('coming-soon-card')) {
                     // Opción: Ocultarla si hay búsqueda
                     if(searchTerm !== "") card.style.display = "none";
                     else card.style.display = "flex";
                     return; 
                }

                const title = card.querySelector('.product-card__title').textContent.toLowerCase();
                if (title.includes(searchTerm)) {
                    card.style.display = "flex"; 
                    hasResults = true;
                } else {
                    card.style.display = "none"; 
                }
            });

            if (hasResults || searchTerm === "") {
                noResultsMessage.style.display = "none";
            } else {
                noResultsMessage.style.display = "block";
            }
        });
    }

    // --- 2. LOGICA DEL MENÚ HUD (MOBILE) ---
    const navToggle = document.getElementById('navToggle');
    const navList = document.getElementById('navList');
    const navLinks = document.querySelectorAll('.nav__link');
    const socialDock = document.querySelector('.social-dock');

    function toggleMenu() {
        navList.classList.toggle('show');
        const icon = navToggle.querySelector('i');
        
        if (navList.classList.contains('show')) {
            // Menú abierto
            icon.classList.remove('fa-bars-staggered');
            icon.classList.add('fa-xmark');
            
            // Si estamos en móvil, ocultar el dock de abajo para limpiar la vista
            if(window.innerWidth < 900) {
                socialDock.style.opacity = '0';
                socialDock.style.pointerEvents = 'none';
            }
        } else {
            // Menú cerrado
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars-staggered');
            
            // Mostrar dock
            socialDock.style.opacity = '1';
            socialDock.style.pointerEvents = 'all';
        }
    }

    if(navToggle) {
        navToggle.addEventListener('click', toggleMenu);
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (navList.classList.contains('show')) toggleMenu();
            });
        });
    }


    // --- 3. ANIMACIÓN SCROLL REVEAL ---
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); 
            }
        });
    }, { threshold: 0.15, rootMargin: "0px 0px -50px 0px" });

    revealElements.forEach(el => revealObserver.observe(el));


    // --- 4. CARRUSEL 3D ---
    const carouselCards = document.querySelectorAll('.carousel-card');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    if(carouselCards.length > 0) {
        let currentIndex = 0;

        function updateCarousel() {
            carouselCards.forEach(card => card.classList.remove('active', 'prev', 'next'));
            
            // Actual
            carouselCards[currentIndex].classList.add('active');
            // Siguiente
            let nextIndex = (currentIndex + 1) % carouselCards.length;
            carouselCards[nextIndex].classList.add('next');
            // Anterior
            let prevIndex = (currentIndex - 1 + carouselCards.length) % carouselCards.length;
            carouselCards[prevIndex].classList.add('prev');
        }

        nextBtn.addEventListener('click', () => {
            currentIndex = (currentIndex + 1) % carouselCards.length;
            updateCarousel();
        });

        prevBtn.addEventListener('click', () => {
            currentIndex = (currentIndex - 1 + carouselCards.length) % carouselCards.length;
            updateCarousel();
        });

        // Click en cards laterales
        carouselCards.forEach((card) => {
            card.addEventListener('click', () => {
                if (card.classList.contains('next')) {
                    currentIndex = (currentIndex + 1) % carouselCards.length;
                    updateCarousel();
                } else if (card.classList.contains('prev')) {
                    currentIndex = (currentIndex - 1 + carouselCards.length) % carouselCards.length;
                    updateCarousel();
                }
            });
        });
        updateCarousel();
    }
});
// --- 5. LOGICA DEL LOCALIZADOR DE TIENDAS (CORREGIDO) ---
    const locatorBtns = document.querySelectorAll('.locator-btn');
    const mainMapFrame = document.getElementById('mainMapFrame');
    const addressText = document.getElementById('addressText');
    const gpsBtn = document.getElementById('gpsBtn'); // El botón de "Ir con GPS"

    if(locatorBtns.length > 0) {
        locatorBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // 1. Quitar clase active de todos
                locatorBtns.forEach(b => b.classList.remove('active'));
                
                // 2. Activar el clickeado
                btn.classList.add('active');

                // 3. Obtener datos del botón (Mapa, Dirección y GPS)
                const newMapSrc = btn.getAttribute('data-map');
                const newAddress = btn.getAttribute('data-address');
                const newGpsLink = btn.getAttribute('data-gps'); // <--- NUEVO

                // 4. Actualizar el Iframe
                if(newMapSrc) mainMapFrame.src = newMapSrc;

                // 5. Actualizar texto de dirección
                if(newAddress) addressText.innerHTML = `<i class="fa-solid fa-location-dot"></i> ${newAddress}`;

                // 6. Actualizar botón de GPS
                if(newGpsLink) gpsBtn.href = newGpsLink;
            });
        });
    }

    