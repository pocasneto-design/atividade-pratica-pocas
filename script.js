// Seleção dos elementos do DOM
const form = document.getElementById('formContato');
const feedback = document.getElementById('feedback');

// Função para validar e simular o envio
form.addEventListener('submit', function(event) {
    // Impede o envio padrão que recarregaria a página
    event.preventDefault();

    // Captura e limpeza de espaços em branco nos valores
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();

    // 1. Validação: Verifica se os campos estão preenchidos
    if (nome === "" || email === "" || mensagem === "") {
        alert("Erro: Por favor, preencha todos os campos obrigatórios.");
        return;
    }

    // 2. Validação: Formato de e-mail usando Expressão Regular (Regex)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert("Erro: O formato do e-mail inserido é inválido.");
        return;
    }

    // 3. Simulação de sucesso (Simulação de Envio)
    console.log("Dados validados e prontos para envio:", { nome, email, mensagem });

    // Limpa os campos do formulário após o sucesso
    form.reset();

    // Exibe o alerta exigido no trabalho
    alert("Mensagem enviada com sucesso!");

    // Exibe uma confirmação visual na própria página
    feedback.innerText = `Obrigado pelo contato, ${nome}! Retornaremos em breve.`;
    feedback.style.display = 'block';

    // Oculta a mensagem de feedback após 5 segundos
    setTimeout(() => {
        feedback.style.display = 'none';
    }, 5000);
});