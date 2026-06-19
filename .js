// Smooth Scroll para links internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        if (this.getAttribute('href') !== '#') {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// Efeito de sombra no navbar ao rolar
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.classList.add('shadow-md');
    } else {
        nav.classList.remove('shadow-md');
    }
});

// Mensagem de sucesso no console
console.log('%c✅ Site AgroVivo carregado com sucesso!', 'color: #166534; font-weight: bold; font-size: 14px;');

// Botão de contato com feedback
document.addEventListener('DOMContentLoaded', () => {
    const contatoButton = document.querySelector('#contato button');
    if (contatoButton) {
        contatoButton.addEventListener('click', () => {
            alert('Obrigado! Em uma versão real, este botão abriria um formulário ou WhatsApp.');
        });
    }
});