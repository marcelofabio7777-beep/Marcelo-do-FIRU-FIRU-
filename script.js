// Menu lateral
const abrirMenu = document.getElementById('abrirMenu');
const fecharMenu = document.getElementById('fecharMenu');
const menuLateral = document.getElementById('menuLateral');

abrirMenu.addEventListener('click', () => menuLateral.classList.add('aberto'));
fecharMenu.addEventListener('click', () => menuLateral.classList.remove('aberto'));

// Abrir e fechar tela do Instagram
const botaoInstagram = document.getElementById('botaoInstagram');
const telaInstagram = document.getElementById('telaInstagram');
const fecharTela = document.getElementById('fecharTela');

botaoInstagram.addEventListener('click', () => telaInstagram.style.display = 'flex');
fecharTela.addEventListener('click', () => telaInstagram.style.display = 'none');

// Copiar texto
const botaoCopiar = document.getElementById('botaoCopiar');
const textoParaCopiar = document.getElementById('textoParaCopiar');

botaoCopiar.addEventListener('click', () => {
    textoParaCopiar.select();
    document.execCommand('copy');
    botaoCopiar.textContent = '✅ TEXTO COPIADO!';
    botaoCopiar.classList.add('copiado');

    setTimeout(() => {
        botaoCopiar.textContent = '📋 COPIAR TEXTO';
        botaoCopiar.classList.remove('copiado');
    }, 2500);
});

// Ir para conversa do Instagram
const botaoIrInstagram = document.getElementById('botaoIrInstagram');
botaoIrInstagram.addEventListener('click', () => {
    window.open('https://ig.me/m/marcelo_ff_1k', '_blank');
});