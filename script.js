const API_URL = "http://localhost:3000/api";

// NAVEGAÇÃO E LOGIN (Mantido)
function fazerLogin() {
    document.getElementById('loginScreen').classList.remove('active');
    document.getElementById('appScreen').classList.add('active');
    carregarDados(); // Chama a busca no banco assim que loga
}

function sair() {
    document.getElementById('appScreen').classList.remove('active');
    document.getElementById('loginScreen').classList.add('active');
}

// RENDERIZAÇÃO DAS TABELAS (Agora busca da API)
async function carregarDados() {
    try {
        const response = await fetch(`${API_URL}/produtos`);
        const produtos = await response.json();

        const tbProdutos = document.getElementById('tabelaProdutos');
        const tbStatus = document.getElementById('tabelaStatus');
        let alertas = [];

        tbProdutos.innerHTML = ''; 
        tbStatus.innerHTML = '';

        produtos.forEach(p => {
            // Tabela de Produtos
            tbProdutos.innerHTML += `
                <tr>
                    <td>${p.id}</td>
                    <td>${p.nome}</td>
                    <td>${p.descricao || '-'}</td>
                    <td>R$ ${parseFloat(p.preco).toFixed(2)}</td>
                    <td>${p.estoque}</td>
                    <td>${p.estoque_min}</td>
                    <td>
                        <button class="btn-yellow" onclick="abrirModal('modalProduto', 'editar', '${p.nome}')">Editar</button>
                        <button class="btn-red" onclick="excluirProduto(${p.id})">Excluir</button>
                    </td>
                </tr>`;

            // Lógica de Status
            let statusBadge = p.estoque < p.estoque_min ? 
                '<span class="badge-yellow">Abaixo do mínimo</span>' : 
                '<span class="badge-green">Normal</span>';
            
            if(p.estoque < p.estoque_min) {
                alertas.push(`"${p.nome}" está abaixo do mínimo (${p.estoque}/${p.estoque_min})`);
            }

            tbStatus.innerHTML += `
                <tr>
                    <td>${p.id}</td><td>${p.nome}</td><td>${p.estoque}</td>
                    <td>${p.estoque_min}</td><td>${statusBadge}</td>
                </tr>`;
        });

        // Atualiza Alertas na tela
        const alertaBox = document.getElementById('alertaEstoque');
        const alertaTexto = document.getElementById('textoAlerta');
        if(alertas.length > 0) {
            alertaBox.style.display = 'block';
            alertaTexto.innerHTML = alertas.join('<br>');
        } else {
            alertaBox.style.display = 'none';
        }

    } catch (error) {
        console.error("Erro ao conectar com a API:", error);
    }
}

// FUNÇÃO PARA SALVAR (Envia via POST para o servidor)
async function salvarProduto() {
    const produto = {
        nome: document.getElementById('prodNome').value,
        descricao: "Produto cadastrado via sistema", // Ideal ter um campo no HTML para isso
        preco: 10.00, // Exemplo fixo, pegue do seu input real
        estoque: 50,
        estoque_min: 10
    };

    try {
        const response = await fetch(`${API_URL}/produtos`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(produto)
        });

        if(response.ok) {
            alert("Produto salvo no banco de dados!");
            fecharModal('modalProduto');
            carregarDados(); // Recarrega a lista atualizada
        }
    } catch (error) {
        alert("Erro ao salvar produto");
    }
}

// Funções de Modal (Mantidas conforme seu original)
function abrirModal(idModal, modo, nome) {
    document.getElementById(idModal).style.display = 'flex';
}
function fecharModal(idModal) {
    document.getElementById(idModal).style.display = 'none';
}