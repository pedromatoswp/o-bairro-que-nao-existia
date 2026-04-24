document.addEventListener('DOMContentLoaded', () => {
    const startBtn = document.getElementById('start-btn');
    const overlay = document.getElementById('overlay');
    const bgMusic = document.getElementById('bg-music');

    // Iniciar experiência
    startBtn.addEventListener('click', () => {
        overlay.style.opacity = '0';
        setTimeout(() => {
            overlay.style.display = 'none';
            bgMusic.play().catch(e => console.log("Audio play blocked"));
        }, 1000);
    });

    // Efeito de revelação ao rolar (Scroll Reveal)
    const observerOptions = {
        threshold: 0.2
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(el => {
        observer.observe(el);
    });

    // Efeito de Glitch aleatório no título
    const title = document.querySelector('.glitch');
    if (title) {
        setInterval(() => {
            title.style.textShadow = Math.random() > 0.9 
                ? `${Math.random()*10}px ${Math.random()*10}px var(--accent-color)` 
                : '2px 2px var(--accent-color)';
        }, 100);
    }

    // Som de passos aleatórios (opcional/imersivo)
    document.addEventListener('scroll', () => {
        if (Math.random() > 0.99) {
            // Aqui poderíamos tocar um som de passo curto
            console.log("Passos ouvidos...");
        }
    });
});
