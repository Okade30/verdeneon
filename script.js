document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Obtener elementos del DOM
    const searchInput = document.getElementById('searchInput');
    const productsGrid = document.getElementById('productsGrid');
    const cards = document.querySelectorAll('.product-card');
    const noResultsMessage = document.getElementById('noResults');

    // 2. Escuchar el evento cuando el usuario escribe
    searchInput.addEventListener('input', (e) => {
        
        const searchTerm = e.target.value.toLowerCase().trim();
        let hasResults = false;

        // 3. Recorrer cada tarjeta de producto
        cards.forEach(card => {
            // Obtener el título de la planta dentro de la tarjeta
            const title = card.querySelector('.product-card__title').textContent.toLowerCase();
            
            // Comprobar si el término de búsqueda está dentro del título
            if (title.includes(searchTerm)) {
                card.style.display = "flex"; // Mostrar (flex porque la tarjeta usa flexbox)
                hasResults = true;
            } else {
                card.style.display = "none"; // Ocultar
            }
        });

        // 4. Mostrar mensaje si no hay ninguna coincidencia
        if (hasResults) {
            noResultsMessage.style.display = "none";
        } else {
            noResultsMessage.style.display = "block";
        }
    });
});

// --- 2. ANIMACIÓN SCROLL REVEAL ---
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            // Opcional: Dejar de observar una vez animado para ahorrar recursos
            observer.unobserve(entry.target); 
        }
    });
}, {
    root: null,
    threshold: 0.15, // Se activa cuando el 15% del elemento es visible
    rootMargin: "0px 0px -50px 0px" // Un pequeño margen para que no anime justo al borde
});

revealElements.forEach(el => revealObserver.observe(el));