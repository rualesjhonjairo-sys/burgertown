function orderWhatsApp() {
    // Tu número de WhatsApp ya configurado correctamente
    const phoneNumber = '573234436648'; // Sin el +, así funciona mejor
    
    const message = '¡Hola! Me interesa hacer un pedido en Burger Town 🍔';
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
}

// Animaciones extras para hacer la página más elegante
document.addEventListener('DOMContentLoaded', function() {
    // Animar los elementos del menú cuando aparecen
    const menuItems = document.querySelectorAll('.menu-item');
    
    menuItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.1}s`;
        item.style.animation = 'fadeInUp 0.6s ease forwards';
        item.style.opacity = '0';
    });
    
    // Efecto de escribir el título
    const title = document.querySelector('.header h1');
    const originalText = title.textContent;
    title.textContent = '';
    
    let i = 0;
    const typeWriter = setInterval(() => {
        if (i < originalText.length) {
            title.textContent += originalText.charAt(i);
            i++;
        } else {
            clearInterval(typeWriter);
        }
    }, 100);
    
    // Efecto de partículas flotantes más elegante
    createFloatingParticles();
});

// Crear partículas flotantes elegantes
function createFloatingParticles() {
    const container = document.querySelector('.floating-elements');
    const particles = ['✨', '🍔', '🌟', '💫', '🍟', '🌭'];
    
    setInterval(() => {
        const particle = document.createElement('div');
        particle.textContent = particles[Math.floor(Math.random() * particles.length)];
        particle.className = 'floating-particle';
        particle.style.position = 'absolute';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.fontSize = (Math.random() * 20 + 15) + 'px';
        particle.style.opacity = '0.3';
        particle.style.animation = 'floatUp 8s linear forwards';
        particle.style.pointerEvents = 'none';
        
        container.appendChild(particle);
        
        // Eliminar la partícula después de la animación
        setTimeout(() => {
            particle.remove();
        }, 8000);
    }, 1500);
}

// Efecto hover más elegante para los elementos del menú
document.addEventListener('DOMContentLoaded', function() {
    const menuItems = document.querySelectorAll('.menu-item');
    
    menuItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(10px) scale(1.02)';
            this.style.boxShadow = '0 8px 25px rgba(255,215,0,0.4)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(5px) scale(1)';
            this.style.boxShadow = '0 5px 15px rgba(255,215,0,0.3)';
        });
    });
});