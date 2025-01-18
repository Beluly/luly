document.getElementById('questionnaireForm').addEventListener('submit', async function(event) {
    event.preventDefault();

    // Validar campo "Outro"
    const workExperience = document.querySelector('input[name="workExperience"]:checked');
    const workComments = document.getElementById('workComments');
    if (workExperience && workExperience.value === 'Outro' && !workComments.value.trim()) {
        alert('Por favor, preencha o comentário para a opção "Outro".');
        workComments.focus();
        return;
    }

    // Dados do formulário
    const formData = {
        name: document.getElementById('name').value.trim(),
        email: document.getElementById('email').value.trim(),
        workExperience: workExperience ? workExperience.value : "",
        workComments: workComments ? workComments.value.trim() : "",
        supervisor: document.getElementById('supervisor').value.trim(),
        supervisorExperience: document.getElementById('supervisorExperience').value.trim(),
        recommendations: document.getElementById('recommendations').value.trim()
    };

    // Enviar dados para o Google Sheets
    try {
        const response = await fetch('COLE_AQUI_O_LINK_DO_APLICATIVO', {
            method: 'POST',
            body: JSON.stringify(formData),
            headers: { 'Content-Type': 'application/json' }
        });

        const result = await response.json();
        if (result.status === "success") {
            document.getElementById('form-container').classList.add('hidden');
            document.getElementById('success-message').classList.remove('hidden');
        } else {
            throw new Error(result.message || 'Erro ao enviar os dados.');
        }
    } catch (error) {
        alert('Ocorreu um erro ao enviar o formulário. Por favor, tente novamente.');
        console.error(error);
    }
});

