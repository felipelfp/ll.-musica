
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-link');
    const tabContents = document.querySelectorAll('.tab-content');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            
            navLinks.forEach(nav => nav.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            
            this.classList.add('active');
            
            
            const tabId = this.getAttribute('data-tab');
            document.getElementById(tabId).classList.add('active');
        });
    });

    
    initCarousel();
});

function initCarousel() {
    const track = document.querySelector('.carousel-track');
    if (!track) return;

    
    const carouselContainer = document.querySelector('.carousel-container');
    
    carouselContainer.addEventListener('mouseenter', function() {
        track.style.animationPlayState = 'paused';
    });
    
    carouselContainer.addEventListener('mouseleave', function() {
        track.style.animationPlayState = 'running';
    });
}


function redirectToHotmart(productId) {
    
    const hotmartLinks = {
        'teclado-original': 'https://pay.hotmart.com/seu-produto-1',
        'teclado-holanda': 'https://pay.hotmart.com/seu-produto-2',
        'strings-orquestra': 'https://pay.hotmart.com/seu-produto-3',
        'bass-vintage': 'https://pay.hotmart.com/seu-produto-4',
        'guitarra-classica': 'https://pay.hotmart.com/seu-produto-5',
        'metais-premium': 'https://pay.hotmart.com/seu-produto-6',
        'pad-continuo': 'https://pay.hotmart.com/seu-produto-7',
        'pad-evolving': 'https://pay.hotmart.com/seu-produto-8',
        'pad-espacial': 'https://pay.hotmart.com/seu-produto-9',
        'pad-warm': 'https://pay.hotmart.com/seu-produto-10',
        'pad-vintage': 'https://pay.hotmart.com/seu-produto-11',
        'pad-orchestral': 'https://pay.hotmart.com/seu-produto-12',
        'template-mix-pro': 'https://pay.hotmart.com/seu-produto-13',
        'eq-master': 'https://pay.hotmart.com/seu-produto-14',
        'compressor-vintage': 'https://pay.hotmart.com/seu-produto-15',
        'reverb-hall': 'https://pay.hotmart.com/seu-produto-16',
        'delay-creative': 'https://pay.hotmart.com/seu-produto-17',
        'master-suite': 'https://pay.hotmart.com/seu-produto-18'
    };

    const link = hotmartLinks[productId];
    
    if (link) {
        
        window.open(link, '_blank');
    } else {
       
        alert(`Redirecionando para pagamento do produto: ${productId}\n\nPor favor, configure o link do Hotmart correspondente no arquivo main.js`);
    }
}


function smoothScroll(target) {
    const element = document.querySelector(target);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

document.addEventListener('DOMContentLoaded', function() {
    
    const buyButtons = document.querySelectorAll('.buy-btn');
    
    buyButtons.forEach(button => {
        button.addEventListener('click', function() {
            const originalText = this.textContent;
            this.textContent = 'Redirecionando...';
            this.disabled = true;
            
           
            setTimeout(() => {
                this.textContent = originalText;
                this.disabled = false;
            }, 6000);
        });
    });

    
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        if (hero) {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
            hero.style.opacity = 1 - scrolled / window.innerHeight;
        }
    });
});

function trackPurchaseClick(productId) {
    
    console.log(`Clique no produto: ${productId}`);
    
    
}


function showProductDetails(productId) {
    
    const modal = document.createElement('div');
    modal.className = 'product-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close-modal">&times;</span>
            <h2>Detalhes do Produto</h2>
            <p>Informações detalhadas sobre ${productId}</p>
            <button onclick="redirectToHotmart('${productId}')" class="buy-btn">
                Comprar Agora
            </button>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    modal.addEventListener('click', function(e) {
        if (e.target === modal || e.target.classList.contains('close-modal')) {
            document.body.removeChild(modal);
        }
    });
}