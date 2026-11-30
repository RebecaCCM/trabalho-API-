const express = require("express");
const app = express();


app.use(express.json());

let produtos = [
    {id: 1, nome: "Teclado", preco: 100},
    {id: 2, nome: "Mouse", preco: 50}
];

// GET - Listar todos os produtos
app.get("/produtos", (req, res) => {
    res.status(200).json(produtos);
});

// GET - Consultar produto por ID
app.get("/produtos/:id", (req, res) => {
    let id = Number(req.params.id);
    let produtoEncontrado = null;

    for (let i = 0; i < produtos.length; i++) {
        if (produtos[i].id === id) {
            produtoEncontrado = produtos[i];
            break;
        }
    }

    if (produtoEncontrado !== null) {
        res.status(200).json(produtoEncontrado);
    } else {
        res.status(404).json({mensagem: "produto não encontrado"});
    }
});

// POST - Cadastrar produto
app.post("/produtos", (req, res) => {
    let novoProduto = req.body;

    novoProduto.id = produtos.length + 1;

    produtos.push(novoProduto);

    res.status(201).json(novoProduto);
});

// PUT - Atualizar produto
app.put("/produtos/:id", (req, res) => {
    let id = Number(req.params.id);
    let posicao = -1;

    for (let i = 0; i < produtos.length; i++) {
        if (produtos[i].id === id) {
            posicao = i;
            break;
        }
    }

    if (posicao !== -1) {
        produtos[posicao].nome = req.body.nome;
        produtos[posicao].preco = req.body.preco;

        res.status(200).json({mensagem: "produto atualizado"});
    } else {
        res.status(404).json({mensagem: "produto não encontrado"});
    }
});

// DELETE - Excluir produto
app.delete("/produtos/:id", (req, res) => {
    let id = Number(req.params.id);
    let posicao = -1;

    for (let i = 0; i < produtos.length; i++) {
        if (produtos[i].id === id) {
            posicao = i;
            break;
        }
    }

    if (posicao !== -1) {
        produtos.splice(posicao, 1);
        res.status(200).json({mensagem: "produto removido"});
    } else {
        res.status(404).json({mensagem: "produto não encontrado"});
    }
});

// Iniciar servidor
app.listen(3000, () => {
    console.log(" rodando em http://localhost:3000/produtos");
});