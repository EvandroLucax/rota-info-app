
const onibusModel = require('../models/onibusModel');

// Listar ônibus
async function listar(req, res) {
    try {
        const onibus = await onibusModel.listar();
        res.render('onibus/listar', { onibus });
    } catch (erro) {
        res.status(500).send('Erro ao listar ônibus.');
    }
}

// Mostrar formulário de cadastro
function formularioCadastro(req, res) {
    res.render('onibus/cadastrar');
}

// Cadastrar ônibus
async function cadastrar(req, res) {
    const { identificacao, placa, id_rota } = req.body;

    if (!identificacao.trim() || !placa.trim() || !id_rota) {
        return res.status(400).send('Preencha todos os campos obrigatórios.');
    }

    try {
        await onibusModel.cadastrar(identificacao, placa, id_rota);
        res.redirect('/onibus');
    } catch (erro) {
        res.status(500).send('Erro ao cadastrar ônibus.');
    }
}

// Mostrar formulário de edição
async function formularioEdicao(req, res) {
    try {
        const onibus = await onibusModel.buscarPorId(req.params.id);

        if (!onibus) {
            return res.status(404).send('Ônibus não encontrado.');
        }

        res.render('onibus/editar', { onibus });
    } catch (erro) {
        res.status(500).send('Erro ao buscar ônibus.');
    }
}

// Editar ônibus
async function editar(req, res) {
    const { identificacao, placa, id_rota } = req.body;

    if (!identificacao || !placa || !id_rota) {
        return res.status(400).send('Preencha todos os campos obrigatórios.');
    }

    try {
        await onibusModel.editar(
            req.params.id,
            identificacao,
            placa,
            id_rota
        );

        res.redirect('/onibus');
    } catch (erro) {
        res.status(500).send('Erro ao editar ônibus.');
    }
}

// Excluir ônibus
async function excluir(req, res) {
    try {
        await onibusModel.excluir(req.params.id);
        res.redirect('/onibus');
    } catch (erro) {
        res.status(500).send('Erro ao excluir ônibus.');
    }
}

module.exports = {
    listar,
    formularioCadastro,
    cadastrar,
    formularioEdicao,
    editar,
    excluir
};
