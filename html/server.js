const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();

// Configurações essenciais
app.use(cors()); // Permite que o seu frontend (HTML) faça requisições para cá
app.use(express.json()); // Permite que a API entenda dados enviados em JSON

// 1. Configuração da Conexão com o Banco de Dados
const db = mysql.createConnection({
    host: 'localhost',
    port: 3307,        // Porta padrão do MySQL (confirme se é essa no seu XAMPP)
    user: 'root',         // Substitua pelo seu usuário do MySQL (geralmente é root)
    password: 'root',         // Substitua pela sua senha (no XAMPP costuma ser vazia)
    database: 'projetotico'   // Substitua pelo nome do banco onde você rodou aquele SQL
});

db.connect((err) => {
    if(err) {
        console.error('Erro ao conectar ao banco de dados:', err);
        return;
    }
    console.log('✅ Conectado ao banco de dados MySQL com sucesso!');
});

// ==========================================
// 2. ROTAS DA API (Endpoints)
// ==========================================

// Rota para LISTAR todos os produtos
app.get('/api/produtos', (req, res) => {
    const query = 'SELECT * FROM produtos ORDER BY nome ASC';
    
    db.query(query, (err, results) => {
        if(err) {
            console.error(err);
            res.status(500).json({ erro: 'Erro ao buscar produtos' });
        } else {
            res.json(results); // Devolve os dados do banco em formato JSON
        }
    });
});

// Rota para CADASTRAR um novo produto
app.post('/api/produtos', (req, res) => {
    // Pega os dados que o HTML enviou
    const { nome, descricao, preco, estoque, estoque_min } = req.body;
    
    const query = 'INSERT INTO produtos (nome, descricao, preco, estoque, estoque_min) VALUES (?, ?, ?, ?, ?)';
    
    db.query(query, [nome, descricao, preco, estoque, estoque_min], (err, results) => {
        if(err) {
            console.error(err);
            res.status(500).json({ erro: 'Erro ao cadastrar produto' });
        } else {
            res.status(201).json({ mensagem: 'Produto cadastrado com sucesso!', id: results.insertId });
        }
    });
});

// ==========================================
// 3. INICIAR O SERVIDOR
// ==========================================
const PORTA = 3000;
app.listen(PORTA, () => {
    console.log(`🚀 Servidor da API rodando em http://localhost:${PORTA}`);
});