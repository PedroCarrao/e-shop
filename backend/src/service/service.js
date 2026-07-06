const fs = require('fs');
const path = require('path');

const caminhoDoJson = path.join(__dirname, '..', '..', '..', 'public', 'e-shop.json');

const lerDadosDoJson = () => {
    try {
        const dadosBrutos = fs.readFileSync(caminhoDoJson, 'utf-8');
        return JSON.parse(dadosBrutos);
    } catch (erro) {
        console.error("Erro ao ler o arquivo JSON de mocks:", erro);
        return []; 
    }
};

const buscarTodosProdutos = () => {
    return lerDadosDoJson();
};

const buscarProdutoPorId = (id) => {
    const produtos = lerDadosDoJson();
    return produtos.find(p => p.id === parseInt(id));
};

module.exports = {
    buscarTodosProdutos,
    buscarProdutoPorId
};