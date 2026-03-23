// Script para o portfólio pessoal - Roberto Arimura

document.addEventListener('DOMContentLoaded', function() {
    
    // --- MENU MOBILE ---
    const menuBurger = document.querySelector('.burger');
    const linksNav = document.querySelector('.nav-links');
    const cadaLink = document.querySelectorAll('.nav-links li');

    menuBurger.addEventListener('click', function() {
        // Abre ou fecha o menu lateral
        linksNav.classList.toggle('nav-active');
        
        // Muda o ícone do burger (opcional)
        menuBurger.classList.toggle('toggle');
    });

    // Fecha o menu quando clica em algum link
    cadaLink.forEach(function(link) {
        link.addEventListener('click', function() {
            if (linksNav.classList.contains('nav-active')) {
                linksNav.classList.remove('nav-active');
                menuBurger.classList.remove('toggle');
            }
        });
    });


    // --- TROCAR TEMA (CLARO/ESCURO) ---
    const botaoTema = document.getElementById('theme-toggle');
    const temaSalvo = localStorage.getItem('meu-tema');

    // Se já tiver um tema salvo, aplica ele
    if (temaSalvo) {
        document.documentElement.setAttribute('data-theme', temaSalvo);
        if (temaSalvo === 'dark') {
            botaoTema.textContent = '☀️ Tema Claro';
        }
    }

    botaoTema.addEventListener('click', function() {
        let temaAtual = document.documentElement.getAttribute('data-theme');
        
        if (temaAtual === 'dark') {
            document.documentElement.setAttribute('data-theme', 'light');
            localStorage.setItem('meu-tema', 'light');
            botaoTema.textContent = '🌙 Mudar Tema';
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('meu-tema', 'dark');
            botaoTema.textContent = '☀️ Tema Claro';
        }
    });


    // --- VALIDAÇÃO DO FORMULÁRIO DE CONTATO ---
    const formContato = document.getElementById('contact-form');
    const divFeedback = document.getElementById('msg-feedback');

    formContato.addEventListener('submit', function(evento) {
        evento.preventDefault(); // Não deixa a página recarregar

        // Pega o que o usuário digitou
        const campoNome = document.getElementById('nome').value;
        const campoEmail = document.getElementById('email').value;
        const campoMensagem = document.getElementById('mensagem').value;

        // Limpa mensagens antigas
        divFeedback.className = 'hidden';
        divFeedback.textContent = '';

        // Verifica se os campos estão vazios
        if (campoNome === '' || campoEmail === '' || campoMensagem === '') {
            mostrarMensagem('Erro: Preencha todos os campos!', 'error');
            return;
        }

        // Validação básica de e-mail
        if (!campoEmail.includes('@') || !campoEmail.includes('.')) {
            mostrarMensagem('Erro: Digite um e-mail válido!', 'error');
            return;
        }

        // Simula o envio da mensagem
        mostrarMensagem('Enviando sua mensagem...', 'success');
        
        setTimeout(function() {
            mostrarMensagem('Sucesso! Mensagem enviada com sucesso.', 'success');
            formContato.reset(); // Limpa o formulário depois de enviar
        }, 2000);
    });

    // Função para mostrar as mensagens na tela
    function mostrarMensagem(texto, tipo) {
        divFeedback.textContent = texto;
        divFeedback.className = tipo; // 'success' ou 'error'
    }

    // Rolagem suave para os links do menu
    document.querySelectorAll('a[href^="#"]').forEach(function(link) {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const destino = document.querySelector(this.getAttribute('href'));
            if (destino) {
                destino.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
