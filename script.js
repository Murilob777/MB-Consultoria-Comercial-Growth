// Seleciona todos os links do menu
const links = document.querySelectorAll('nav a');

// Percorre todos os links
links.forEach(link => {

    // Adiciona evento de clique
    link.addEventListener('click', () => {

        // Mostra mensagem no console
        console.log('Menu clicado!');

    });

});


// ================= EMAILJS =================

// Inicializa o EmailJS com sua Public Key
// Substitua 'SUA_PUBLIC_KEY' pela sua chave
emailjs.init('apZ2O_02HuO21FnoB');


function enviarFormulario() {

    // Pega o valor de cada campo
    const nome     = document.getElementById('nome').value.trim();
    const email    = document.getElementById('email').value.trim();
    const empresa  = document.getElementById('empresa').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();

    // Verifica se algum campo está vazio
    if (!nome || !email || !empresa || !mensagem) {
        alert('Por favor, preencha todos os campos antes de enviar.');
        return;
    }

    // Monta o objeto com os dados que serão enviados
    // Os nomes aqui devem ser iguais aos {{campos}} do template no EmailJS
    const dados = {
        nome:     nome,
        email:    email,
        empresa:  empresa,
        mensagem: mensagem
    };

    // Botão vira "Enviando..." para o usuário saber que está processando
    const botao = document.querySelector('.botao-cadastro');
    botao.textContent = 'Enviando...';
    botao.disabled = true;

    // Envia o e-mail via EmailJS
    // Substitua pelos seus IDs reais
    emailjs.send('service_dz8mnvg', 'template_7m2m0vq', dados)

        // Se der certo
        .then(() => {
            alert(`Obrigado, ${nome}! Sua mensagem foi enviada com sucesso. Entraremos em contato em breve.`);

            // Limpa os campos
            document.getElementById('nome').value     = '';
            document.getElementById('email').value    = '';
            document.getElementById('empresa').value  = '';
            document.getElementById('mensagem').value = '';

            // Volta o botão ao normal
            botao.textContent = 'Enviar';
            botao.disabled = false;
        })

        // Se der erro
        .catch((erro) => {
            alert('Erro ao enviar. Tente novamente.');
            console.error('Erro EmailJS:', erro);

            // Volta o botão ao normal
            botao.textContent = 'Enviar';
            botao.disabled = false;
        });

}