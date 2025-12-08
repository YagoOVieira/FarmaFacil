// NAVIGATION MENU - REFINADO E CORRIGIDO
document.addEventListener('DOMContentLoaded', () => {
    // Elementos principais
    const menuToggle = document.getElementById('menuToggle');
    const navList = document.getElementById('navList');
    const navLinks = document.querySelectorAll('.nav-link');
    const body = document.body;
    
    // IDs das seções correspondentes aos links
    const sectionIds = {
        'FarmaFácil': 'hero-section',
        'Quem Somos?': 'qs-section',
        'Serviços': 'servicos-section',
        'Medicamentos': 'medicamentos-section',
        'Enciclopédia': 'enciclopedia-section'
    };
    
    // Criar overlay se não existir
    let overlay = document.querySelector('.nav-overlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.className = 'nav-overlay';
        document.body.appendChild(overlay);
    }
    
    // Função para fechar menu
    const closeMenu = () => {
        if (menuToggle) menuToggle.classList.remove('active');
        if (navList) navList.classList.remove('active');
        if (overlay) overlay.classList.remove('active');
        body.style.overflow = '';
        body.style.height = '';
        
        // Acessibilidade
        if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
        if (navList) navList.setAttribute('aria-hidden', 'true');
    };
    
    // Função para abrir menu
    const openMenu = () => {
        if (menuToggle) menuToggle.classList.add('active');
        if (navList) navList.classList.add('active');
        if (overlay) overlay.classList.add('active');
        body.style.overflow = 'hidden';
        body.style.height = '100vh';
        
        // Acessibilidade
        if (menuToggle) menuToggle.setAttribute('aria-expanded', 'true');
        if (navList) navList.setAttribute('aria-hidden', 'false');
    };
    
    // Toggle menu
    if (menuToggle) {
        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            const isActive = menuToggle.classList.contains('active');
            
            if (isActive) {
                closeMenu();
            } else {
                openMenu();
            }
        });
    }
    
    // Fechar menu ao clicar no overlay
    if (overlay) {
        overlay.addEventListener('click', closeMenu);
    }
    
    // Configurar navegação para cada link
    navLinks.forEach(link => {
        // Atribuir IDs corretos baseados no texto do link
        const linkText = link.textContent.trim();
        const targetId = sectionIds[linkText];
        
        if (targetId) {
            link.href = `#${targetId}`;
            
            // Adicionar evento de clique
            link.addEventListener('click', (e) => {
                e.preventDefault();
                
                // Fechar menu se estiver aberto (mobile)
                if (window.innerWidth <= 900) {
                    closeMenu();
                }
                
                // Encontrar a seção alvo
                const targetSection = document.getElementById(targetId);
                
                if (targetSection) {
                    // Calcular posição considerando a navbar
                    const navbarHeight = document.querySelector('.navbar').offsetHeight;
                    const targetPosition = targetSection.offsetTop - navbarHeight;
                    
                    // Scroll suave para a seção
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                    
                    // Atualizar URL sem recarregar
                    history.pushState(null, null, `#${targetId}`);
                    
                    // Remover classe active de todos os links
                    navLinks.forEach(l => l.classList.remove('active'));
                    // Adicionar classe active ao link clicado
                    link.classList.add('active');
                }
            });
        }
        
        // Fechar menu ao clicar em qualquer link (mobile)
        if (window.innerWidth <= 900) {
            link.addEventListener('click', closeMenu);
        }
    });
    
    // Fechar menu ao redimensionar para desktop
    window.addEventListener('resize', () => {
        if (window.innerWidth > 900) {
            closeMenu();
        }
    });
    
    // Fechar menu com tecla ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && menuToggle && menuToggle.classList.contains('active')) {
            closeMenu();
        }
    });
    
    // Highlight do link ativo baseado na posição de scroll
    const highlightActiveLink = () => {
        const sections = Object.values(sectionIds).map(id => document.getElementById(id)).filter(Boolean);
        const scrollPos = window.scrollY + 100;
        
        let currentSection = null;
        
        // Encontrar seção atual
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                currentSection = section.id;
            }
        });
        
        // Se não encontrou, verificar se está no topo
        if (!currentSection && scrollPos < 100) {
            currentSection = 'hero-section';
        }
        
        // Atualizar links ativos
        navLinks.forEach(link => {
            link.classList.remove('active');
            const linkText = link.textContent.trim();
            const linkTargetId = sectionIds[linkText];
            
            if (linkTargetId === currentSection) {
                link.classList.add('active');
            }
        });
    };
    
    // Observador de scroll para highlight
    window.addEventListener('scroll', highlightActiveLink);
    highlightActiveLink(); // Inicializar
    
    // Acessibilidade - inicialização
    if (menuToggle) {
        menuToggle.setAttribute('aria-label', 'Abrir/Fechar menu de navegação');
        menuToggle.setAttribute('aria-controls', 'navList');
        menuToggle.setAttribute('aria-expanded', 'false');
    }
    
    if (navList) {
        navList.setAttribute('aria-hidden', 'true');
        navList.setAttribute('aria-label', 'Menu principal de navegação');
    }
    
    // Navegação por teclado no menu mobile
    if (menuToggle) {
        menuToggle.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                menuToggle.click();
            }
        });
    }
    
    // Adicionar IDs às seções se não existirem
    Object.entries(sectionIds).forEach(([linkText, sectionId]) => {
        const section = document.getElementById(sectionId);
        if (!section) {
            // Tentar encontrar seção por classe
            const sectionClass = sectionId.replace('-section', '-section');
            const sectionByClass = document.querySelector(`.${sectionClass}`);
            if (sectionByClass && !sectionByClass.id) {
                sectionByClass.id = sectionId;
            }
        }
    });
});