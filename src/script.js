document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const user = document.getElementById('username').value;
        const pass = document.getElementById('password').value;

        // Simulação simples de validação
        if(user && pass) {
            console.log("Tentativa de login:", user);
            
            // Feedback visual no botão
            const btn = document.querySelector('.btn-primary');
            const originalText = btn.innerText;
            
            btn.innerText = "Entrando...";
            btn.style.background = "#41f1b6"; // Cor de sucesso temporária
            
            setTimeout(() => {
                alert("Login simulado com sucesso! Redirecionando para o Dashboard...");
                // Aqui você redirecionaria: window.location.href = 'dashboard.html';
                btn.innerText = originalText;
                btn.style.background = "#7380ec";
            }, 1000);
        }
    });
});