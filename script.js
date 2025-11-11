document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const exploreBtn = document.getElementById('explore-btn');

    // --- Funcionalidade do Menu Hamburguer ---
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // Fechar o menu ao clicar em um link (apenas para mobile)
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
            }
        });
    });

    // --- Scroll Suave para Ancoras ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- Botão "Comece a Explorar" ---
    if (exploreBtn) {
        exploreBtn.addEventListener('click', () => {
            document.getElementById('pontos-turisticos').scrollIntoView({
                behavior: 'smooth'
            });
        });
    }

    // --- Funcionalidade do Modal de Detalhes (Lê do HTML) ---
    const modal = document.getElementById('details-modal');
    const closeModalBtn = document.querySelector('.close-button');
    const modalImage = document.getElementById('modal-image');
    const modalTitle = document.getElementById('modal-title');
    const modalDescription = document.getElementById('modal-description');
    const modalInfo = document.getElementById('modal-info');
    const modalMap = document.getElementById('modal-map');

    document.querySelectorAll('.view-details').forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const card = e.target.closest('.card'); // Encontra o card pai
            if (card) {
                // Pega as informações diretamente dos elementos filhos do card
                const imageUrl = card.querySelector('img').src;
                const title = card.querySelector('h3').textContent;
                const shortDescription = card.querySelector('.short-description') ? card.querySelector('.short-description').textContent : '';
                const longDescription = card.querySelector('.long-description') ? card.querySelector('.long-description').textContent : shortDescription; // Usa a curta se a longa não existir
                const extraInfo = card.querySelector('.extra-info') ? card.querySelector('.extra-info').textContent : '';
                const location = card.querySelector('.location') ? card.querySelector('.location').textContent : 'Não informado';

                modalImage.src = imageUrl;
                modalImage.alt = title;
                modalTitle.textContent = title;
                modalDescription.textContent = longDescription;
                modalInfo.innerHTML = `<strong>Informações:</strong> ${extraInfo}`;
                modalMap.innerHTML = `<p>Localização: ${location}</p><p>(Simulação de Mapa)</p>`; // Exibir localização ou iframe de mapa

                modal.style.display = 'flex'; // Exibe o modal
            }
        });
    });

    closeModalBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    // Fechar modal ao clicar fora do conteúdo
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    // --- Funcionalidade do Formulário de Contato (Simulado) ---
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Mensagem enviada com sucesso! (Esta é uma simulação)');
            contactForm.reset();
        });
    }
});
