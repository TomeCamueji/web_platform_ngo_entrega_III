// assets/js/main.js

document.addEventListener('DOMContentLoaded', () => {
    // 1. Inicializa o Menu Hambúrguer (Manipulação do DOM)
    const menuToggle = document.querySelector('.menu-toggle');
    const navUl = document.querySelector('header nav ul');

    if (menuToggle && navUl) {
        menuToggle.addEventListener('click', () => {
            navUl.classList.toggle('active');
            menuToggle.classList.toggle('active');
            
            // Adiciona/Remove atributo ARIA para acessibilidade
            const isExpanded = navUl.classList.contains('active');
            menuToggle.setAttribute('aria-expanded', isExpanded);
        });
    }

    // 2. Inicializa a Validação de Formulário na página de cadastro
    const form = document.querySelector('#formulario-voluntario form');
    if (form) {
        form.addEventListener('submit', function(event) {
            // Previne o envio padrão para fazer a validação primeiro
            event.preventDefault();

            let isValid = true;
            let firstInvalidField = null;

            // Seleciona todos os inputs e selects que precisam de validação
            const fieldsToValidate = form.querySelectorAll('input[required], select[required]');

            // Remove mensagens de erro antigas
            form.querySelectorAll('.error-message').forEach(msg => msg.remove());

            fieldsToValidate.forEach(field => {
                const isFieldValid = field.checkValidity();
                if (!isFieldValid) {
                    isValid = false;
                    if (!firstInvalidField) {
                        firstInvalidField = field;
                    }

                    // Cria e exibe a mensagem de erro
                    const errorMessage = document.createElement('p');
                    errorMessage.className = 'error-message';
                    errorMessage.textContent = field.validationMessage || 'Este campo é obrigatório.';
                    field.parentElement.appendChild(errorMessage);
                }
            });

            if (isValid) {
                // Se tudo for válido, pode-se prosseguir com o envio
                alert('Cadastro enviado com sucesso! (Simulação)');
                form.reset(); // Limpa o formulário
            } else {
                // Foca no primeiro campo inválido para melhor acessibilidade
                if(firstInvalidField) {
                    firstInvalidField.focus();
                }
            }
        });
    }
});
