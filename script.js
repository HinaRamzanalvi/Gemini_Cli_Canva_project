document.addEventListener('DOMContentLoaded', () => {
    // --- Modal and Sidebar (unchanged) ---
    const createBtn = document.querySelector('.create-btn');
    const modalOverlay = document.getElementById('create-modal');
    const closeModalBtn = document.querySelector('.close-modal-btn');
    if (createBtn && modalOverlay && closeModalBtn) {
        createBtn.addEventListener('click', () => {
            modalOverlay.style.display = 'flex';
        });
        const closeModal = () => {
            modalOverlay.style.display = 'none';
        }
        closeModalBtn.addEventListener('click', closeModal);
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                closeModal();
            }
        });
    }

    const sidebar = document.querySelector('.sidebar');
    const hamburger = document.querySelector('.logo .fa-bars');
    if (sidebar && hamburger) {
        hamburger.addEventListener('click', () => {
            sidebar.classList.toggle('collapsed');
        });
    }

    // --- Live Search for New Layout ---
    const searchBar = document.querySelector('.search-bar input');
    const templateRows = document.querySelectorAll('.template-row');

    if (searchBar && templateRows.length > 0) {
        searchBar.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();

            templateRows.forEach(row => {
                const cards = row.querySelectorAll('.template-card');
                let visibleCardsInRow = 0;

                cards.forEach(card => {
                    const title = card.querySelector('p').textContent.toLowerCase();
                    if (title.includes(searchTerm)) {
                        card.style.display = 'block';
                        visibleCardsInRow++;
                    } else {
                        card.style.display = 'none';
                    }
                });

                // Hide the entire row if no cards match the search
                if (visibleCardsInRow === 0) {
                    row.style.display = 'none';
                } else {
                    row.style.display = 'block';
                }
            });
        });
    }

    // --- Placeholder Alerts for new elements ---
    const quickLinks = document.querySelectorAll('.quick-links .link-item');
    quickLinks.forEach(link => {
        link.addEventListener('click', function() {
            const linkName = this.querySelector('span').textContent;
            alert(`Placeholder: Showing templates for ${linkName}`);
        });
    });

    const allTemplateCards = document.querySelectorAll('.template-card');
    allTemplateCards.forEach(card => {
        card.addEventListener('click', () => {
            alert(`Placeholder: Opening template "${card.querySelector('p').textContent.trim()}"`);
        });
    });
    
    const seeAllBtns = document.querySelectorAll('.see-all-btn');
    seeAllBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const category = btn.previousElementSibling.textContent;
            alert(`Placeholder: Seeing all templates for ${category}`);
        });
    });

    // --- Responsive Sidebar Handler ---
    const handleSidebar = () => {
        const sidebar = document.querySelector('.sidebar');
        if (window.innerWidth <= 768) {
            sidebar.classList.add('collapsed');
        } else {
            sidebar.classList.remove('collapsed');
        }
    };

    // Initial check
    handleSidebar();

    // Adjust on resize
    window.addEventListener('resize', handleSidebar);
});