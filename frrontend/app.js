// Alternar entre telas
function mostrarTela(telaId) {
    const telas = document.querySelectorAll('.tela');
    telas.forEach(tela => tela.classList.add('hidden'));
    document.getElementById(telaId).classList.remove('hidden');
}

// Login via API
const loginForm = document.getElementById('loginForm');
loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = loginForm.querySelector('input[type="email"]').value;
    const senha = loginForm.querySelector('input[type="password"]').value;

    try {
        const response = await fetch('http://localhost:3000/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, senha })
        });

        const data = await response.json();

        if(response.ok && data.success) {
            // Preencher nome do usuário nas telas
            document.getElementById('userName2').textContent = data.nome;
            document.getElementById('userName3').textContent = data.nome;

            // Mostrar tela 2
            mostrarTela('tela2');

            // Puxar lista de locais
            carregarLocais();
        } else {
            alert(data.message || 'Erro no login');
        }

    } catch (error) {
        alert('Erro ao conectar com o servidor');
        console.error(error);
    }
});

// Carregar lista de locais via API
async function carregarLocais() {
    try {
        const response = await fetch('http://localhost:3000/locais');
        const locais = await response.json();

        const lista = document.querySelector('.lista-locais');
        lista.innerHTML = '';

        locais.forEach(local => {
            const li = document.createElement('li');
            li.textContent = local.nome;
            lista.appendChild(li);
        });

    } catch (error) {
        console.error('Erro ao carregar locais:', error);
    }
}

// Navegação pelos ícones
document.querySelectorAll('.footer-screen2 .icon').forEach((icon, index) => {
    if(index === 1) { // Segundo ícone leva para tela 3
        icon.addEventListener('click', () => mostrarTela('tela3'));
    } else if(index === 0) { // Primeiro ícone volta para tela 2
        icon.addEventListener('click', () => mostrarTela('tela2'));
    }
});

