const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('../frontend'));

const usuarios = [
    { email: 'teste@teste.com', senha: '1234', nome: 'João Braun' }
];

const locais = [
    { id: 1, nome: 'Bar 1' },
    { id: 2, nome: 'Bar 2' },
    { id: 3, nome: 'Bar 3' },
    { id: 4, nome: 'Bar 4' }
];

app.post('/login', (req, res) => {
    const { email, senha } = req.body;
    const usuario = usuarios.find(u => u.email === email && u.senha === senha);
    if(usuario) {
        res.json({ success: true, nome: usuario.nome });
    } else {
        res.status(401).json({ success: false, message: 'Usuário ou senha inválidos' });
    }
});

app.get('/locais', (req, res) => {
    res.json(locais);
});

app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
});
