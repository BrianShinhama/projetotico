// SIMULAÇÃO DE DADOS (Mock)
const produtos = [
    { id: 1, nome: 'Caneta Esferográfica', desc: 'Caneta azul ponta fina', preco: 2.50, estoque: 150, min: 20 },
    { id: 2, nome: 'Caderno Universitário', desc: 'Caderno 200 folhas capa dura', preco: 25.90, estoque: 80, min: 10 },
    { id: 3, nome: 'Borracha Branca', desc: 'Borracha macia escolar', preco: 1.50, estoque: 200, min: 30 },
    { id: 5, nome: 'Mochila Escolar', desc: 'Mochila resistente 30L', preco: 89.90, estoque: 15, min: 5 },
    { id: 6, nome: 'Notebook', desc: 'Equipamento novo', preco: 500.00, estoque: 4, min: 5 }
];

const movimentacoes = [
    { data: '05/04/2026', produto: 'Notebook', tipo: 'Entrada', qtd: 5 },
    { data: '05/04/2026', produto: 'Notebook', tipo: 'Saida', qtd: 11 },
    { data: '20/03/2026', produto: 'Mochila Escolar', tipo: 'Saida', qtd: 3 }
];

// NAVEGAÇÃO E LOGIN
function fazerLogin() {
    document.getElementById('loginScreen').classList.remove('active');
    document.getElementById('appScreen').classList.add('active');
    carregarDados();
}

function sair() {
    document.getElementById('appScreen').classList.remove('active');
    document.getElementById('loginScreen').classList.add('active');
}

function mudarAba(abaId) {
    document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
    document.querySelectorAll('.nav-links button').forEach(btn => btn.classList.remove('active'));
    
    document.getElementById(`aba-${abaId}`).classList.add('active');
    
    // Capitaliza a primeira letra do ID para achar o botão correto (abaProdutos, abaMovimentacoes)
    const btnId = 'aba' + abaId.charAt(0).toUpperCase() + abaId.slice(1);
    document.getElementById(btnId).classList.add('active');
}

// MODAIS
function abrirModal(idModal, modo = 'novo', nomeProd = '') {
    const modal = document.getElementById(idModal);
    modal.style.display = 'flex';
    
    if(idModal === 'modalProduto') {
        const titulo = document.getElementById('tituloModalProduto');
        if(modo === 'editar') {
            titulo.innerText = 'Editar Produto';
            document.getElementById('prodNome').value = nomeProd; // Preenche pro usuário ver
        } else {
            titulo.innerText = 'Novo Produto';
            document.getElementById('prodNome').value = ''; 
        }
    }
}

function fecharModal(idModal) {
    document.getElementById(idModal).style.display = 'none';
}

// FUNÇÕES DE AÇÃO
function salvarProduto() {
    alert("Produto salvo com sucesso! (Conectar com API depois)");
    fecharModal('modalProduto');
}

function salvarMovimentacao() {
    alert("Movimentação registrada! (Conectar com API depois)");
    fecharModal('modalMovimentacao');
}

function excluirProduto(nomeProduto) {
    // Usa a caixa de confirmação nativa do navegador (igual à sua imagem)
    if(confirm(`Deseja excluir o produto "${nomeProduto}"?`)) {
        alert("Produto excluído! (Backend precisará processar o DELETE)");
    }
}

// RENDERIZAÇÃO DAS TABELAS
function carregarDados() {
    const tbProdutos = document.getElementById('tabelaProdutos');
    const tbStatus = document.getElementById('tabelaStatus');
    const tbHist = document.getElementById('tabelaHistorico');
    let alertas = [];

    // Limpa tabelas
    tbProdutos.innerHTML = ''; tbStatus.innerHTML = ''; tbHist.innerHTML = '';

    // Ordenação alfabética (Bubble Sort simulado pelo JS .sort)
    const produtosOrdenados = [...produtos].sort((a, b) => a.nome.localeCompare(b.nome));

    produtosOrdenados.forEach(p => {
        // Tabela de Produtos (Aba 1)
        tbProdutos.innerHTML += `
            <tr>
                <td>${p.id}</td><td>${p.nome}</td><td>${p.desc}</td>
                <td>${p.preco.toFixed(2)}</td><td>${p.estoque}</td><td>${p.min}</td>
                <td>
                    <button class="btn-yellow" onclick="abrirModal('modalProduto', 'editar', '${p.nome}')">Editar</button>
                    <button class="btn-red" onclick="excluirProduto('${p.nome}')">Excluir</button>
                </td>
            </tr>
        `;

        // Lógica de Status (Aba 2)
        let statusBadge = p.estoque < p.min ? '<span class="badge-yellow">Abaixo do mínimo</span>' : '<span class="badge-green">Normal</span>';
        if(p.estoque < p.min) alertas.push(`"${p.nome}" está abaixo do mínimo (${p.estoque}/${p.min})`);

        tbStatus.innerHTML += `
            <tr>
                <td>${p.id}</td><td>${p.nome}</td><td>${p.estoque}</td><td>${p.min}</td><td>${statusBadge}</td>
            </tr>
        `;
    });

    // Tabela de Histórico (Aba 2)
    movimentacoes.forEach(m => {
        let badgeTipo = m.tipo === 'Entrada' ? '<span class="badge-green">Entrada</span>' : '<span class="badge-red">Saída</span>';
        tbHist.innerHTML += `
            <tr><td>${m.data}</td><td>${m.produto}</td><td>${badgeTipo}</td><td>${m.qtd}</td></tr>
        `;
    });

    // Atualiza Alertas
    const alertaBox = document.getElementById('alertaEstoque');
    const alertaTexto = document.getElementById('textoAlerta');
    if(alertas.length > 0) {
        alertaBox.style.display = 'block';
        alertaTexto.innerHTML = alertas.join('<br>');
    } else {
        alertaBox.style.display = 'none';
    }
}