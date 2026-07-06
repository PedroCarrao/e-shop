const auth = {
    async login() {
        const u = document.getElementById('user-login').value;
        const p = document.getElementById('pass-login').value;

        const response = await fetch('/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username: u, password: p })
        });

        const resultado = await response.json();

        if (resultado.sucesso) {
            // Recarrega a página para atualizar o estado completo vindo da sessão
            location.reload();
        } else {
            alert(resultado.mensagem);
        }
    },

    async logout() {
        await fetch('/api/logout', { method: 'POST' });
        location.reload();
    },

    async check() {
        // Busca do servidor se o usuário está logado ou não
        const response = await fetch('/api/status-sessao');
        const sessao = await response.json();
        
        const section = document.getElementById('auth-section');
        if (sessao.logado) {
            section.innerHTML = `<span class="text-white me-2 small">Olá, <b>${sessao.usuario}</b></span><button class="btn btn-sm btn-danger" onclick="auth.logout()">Sair</button>`;
        } else {
            section.innerHTML = `<button class="btn btn-sm btn-outline-light" onclick="auth.toggleLoginForm()">Login</button>`;
        }
    },

    toggleLoginForm() {
        const el = document.getElementById('login-container');
        el.style.display = el.style.display === 'none' ? 'block' : 'none';
    }
};

document.addEventListener('DOMContentLoaded', () => auth.check());