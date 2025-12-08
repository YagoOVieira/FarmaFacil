// CARROSSEL DE MEDICAMENTOS - COM DESLIZAMENTO DIRECIONAL
class CarrosselMedicamentos {
    constructor() {
        this.carrossel = document.querySelector('.carrossel');
        this.slidesContainer = document.getElementById('slidesContainer');
        this.slides = Array.from(document.querySelectorAll('.slide-item'));
        this.btnAnterior = document.getElementById('btnAnterior');
        this.btnProximo = document.getElementById('btnProximo');
        this.indicadoresContainer = document.getElementById('indicadores');
        
        this.slideAtual = 0;
        this.totalSlides = this.slides.length;
        this.transitionAtiva = false;
        this.direcao = 'proximo';
        
        this.init();
    }
    
    init() {
        this.configurarSlides();
        this.criarIndicadores();
        this.adicionarEventListeners();
        this.posicionarSlides();
        this.atualizarBotoes();
        
        window.addEventListener('resize', () => {
            this.posicionarSlides();
        });
    }
    
    configurarSlides() {
        this.slides.forEach((slide, index) => {
            slide.dataset.index = index;
            slide.removeAttribute('data-position');
            slide.classList.remove('entrando-direita', 'entrando-esquerda', 'saindo-direita', 'saindo-esquerda');
        });
    }
    
    criarIndicadores() {
        this.indicadoresContainer.innerHTML = '';
        
        for (let i = 0; i < this.totalSlides; i++) {
            const indicador = document.createElement('div');
            indicador.className = 'indicador';
            if (i === 0) indicador.classList.add('ativo');
            
            indicador.addEventListener('click', () => {
                if (i !== this.slideAtual && !this.transitionAtiva) {
                    this.direcao = i > this.slideAtual ? 'proximo' : 'anterior';
                    this.irParaSlide(i);
                }
            });
            
            this.indicadoresContainer.appendChild(indicador);
        }
    }
    
    adicionarEventListeners() {
        this.btnAnterior.addEventListener('click', () => {
            if (!this.transitionAtiva) {
                this.direcao = 'anterior';
                this.slideAnterior();
            }
        });
        
        this.btnProximo.addEventListener('click', () => {
            if (!this.transitionAtiva) {
                this.direcao = 'proximo';
                this.slideProximo();
            }
        });
        
        document.addEventListener('keydown', (e) => {
            if (!this.transitionAtiva) {
                if (e.key === 'ArrowLeft') {
                    this.direcao = 'anterior';
                    this.slideAnterior();
                }
                if (e.key === 'ArrowRight') {
                    this.direcao = 'proximo';
                    this.slideProximo();
                }
            }
        });
        
        this.adicionarSwipe();
    }
    
    adicionarSwipe() {
        let startX = 0;
        let endX = 0;
        let startTime = 0;
        
        this.slidesContainer.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            startTime = Date.now();
        }, { passive: true });
        
        this.slidesContainer.addEventListener('touchmove', (e) => {
            endX = e.touches[0].clientX;
        }, { passive: true });
        
        this.slidesContainer.addEventListener('touchend', () => {
            if (this.transitionAtiva) return;
            
            const diff = startX - endX;
            const swipeThreshold = 50;
            const timeDiff = Date.now() - startTime;
            
            if (Math.abs(diff) > swipeThreshold && timeDiff < 300) {
                if (diff > 0) {
                    this.direcao = 'proximo';
                    this.slideProximo();
                } else {
                    this.direcao = 'anterior';
                    this.slideAnterior();
                }
            }
        });
    }
    
    slideAnterior() {
        if (this.slideAtual > 0) {
            this.irParaSlide(this.slideAtual - 1);
        }
    }
    
    slideProximo() {
        if (this.slideAtual < this.totalSlides - 1) {
            this.irParaSlide(this.slideAtual + 1);
        }
    }
    
    irParaSlide(indice) {
        if (indice === this.slideAtual || this.transitionAtiva) return;
        
        this.transitionAtiva = true;
        const slideAtual = this.slides[this.slideAtual];
        const novoSslide = this.slides[indice];
        
        this.limparAnimacoes();
        this.desativarInteracoes();
        
        if (this.direcao === 'proximo') {
            this.aplicarAnimacaoProximo(slideAtual, novoSslide);
        } else {
            this.aplicarAnimacaoAnterior(slideAtual, novoSslide);
        }
        
        setTimeout(() => {
            this.finalizarTransicao(indice);
        }, 500);
    }
    
    aplicarAnimacaoProximo(slideAtual, novoSslide) {
        slideAtual.classList.add('saindo-esquerda');
        novoSslide.classList.add('entrando-direita');
    }
    
    aplicarAnimacaoAnterior(slideAtual, novoSslide) {
        slideAtual.classList.add('saindo-direita');
        novoSslide.classList.add('entrando-esquerda');
    }
    
    limparAnimacoes() {
        this.slides.forEach(slide => {
            slide.classList.remove('entrando-direita', 'entrando-esquerda', 'saindo-direita', 'saindo-esquerda');
        });
    }
    
    desativarInteracoes() {
        this.slides.forEach(slide => {
            slide.style.pointerEvents = 'none';
        });
        this.btnAnterior.style.pointerEvents = 'none';
        this.btnProximo.style.pointerEvents = 'none';
        this.indicadoresContainer.style.pointerEvents = 'none';
    }
    
    ativarInteracoes() {
        this.slides.forEach(slide => {
            slide.style.pointerEvents = 'auto';
        });
        this.btnAnterior.style.pointerEvents = 'auto';
        this.btnProximo.style.pointerEvents = 'auto';
        this.indicadoresContainer.style.pointerEvents = 'auto';
    }
    
    finalizarTransicao(novoIndice) {
        this.slideAtual = novoIndice;
        
        this.limparAnimacoes();
        this.posicionarSlides();
        this.atualizarIndicadores();
        this.atualizarBotoes();
        this.ativarInteracoes();
        
        this.transitionAtiva = false;
    }
    
    posicionarSlides() {
        this.slides.forEach((slide, index) => {
            const diff = index - this.slideAtual;
            
            slide.removeAttribute('data-position');
            
            if (Math.abs(diff) <= 3) {
                slide.setAttribute('data-position', diff.toString());
            } else if (diff < -3) {
                slide.setAttribute('data-position', '-4');
            } else if (diff > 3) {
                slide.setAttribute('data-position', '4');
            }
        });
    }
    
    atualizarIndicadores() {
        const indicadores = this.indicadoresContainer.querySelectorAll('.indicador');
        indicadores.forEach((indicador, index) => {
            indicador.classList.toggle('ativo', index === this.slideAtual);
        });
    }
    
    atualizarBotoes() {
        this.btnAnterior.disabled = this.slideAtual === 0;
        this.btnProximo.disabled = this.slideAtual === this.totalSlides - 1;
    }
}

// Inicializar carrossel quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    const carrossel = new CarrosselMedicamentos();
});