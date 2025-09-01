// script.js
// Captura o  envio do formulário e mostra uma mensagem
document.getElementById('form-contato').addEventListener('submit', function(e) {
    e.preventDefault(); // Evita o envio real
    alert("Mensagem enviada com sucesso!");
});
