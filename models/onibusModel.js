
const conexao = require('../config/database');

// Listar todos os ônibus
function listar() {
    return new Promise((resolve, reject) => {
        conexao.query('SELECT * FROM onibus', function (erro, resultados) {
            if (erro) {
                reject(erro);
            } else {
                resolve(resultados);
            }
        });
    });
}

// Cadastrar ônibus
function cadastrar(identificacao, placa, id_rota) {
    return new Promise((resolve, reject) => {
        const sql = 'INSERT INTO onibus (identificacao, placa, id_rota) VALUES (?, ?, ?)';

        conexao.query(sql, [identificacao, placa, id_rota], function (erro, resultado) {
            if (erro) {
                reject(erro);
            } else {
                resolve(resultado);
            }
        });
    });
}

// Buscar ônibus pelo ID
function buscarPorId(id) {
    return new Promise((resolve, reject) => {
        conexao.query('SELECT * FROM onibus WHERE id_onibus = ?', [id], function (erro, resultados) {
            if (erro) {
                reject(erro);
            } else {
                resolve(resultados[0]);
            }
        });
    });
}

// Editar ônibus
function editar(id, identificacao, placa, id_rota) {
    return new Promise((resolve, reject) => {
        const sql = 'UPDATE onibus SET identificacao = ?, placa = ?, id_rota = ? WHERE id_onibus = ?';

        conexao.query(sql, [identificacao, placa, id_rota, id], function (erro, resultado) {
            if (erro) {
                reject(erro);
            } else {
                resolve(resultado);
            }
        });
    });
}

// Excluir ônibus
function excluir(id) {
    return new Promise((resolve, reject) => {
        conexao.query('DELETE FROM onibus WHERE id_onibus = ?', [id], function (erro, resultado) {
            if (erro) {
                reject(erro);
            } else {
                resolve(resultado);
            }
        });
    });
}

module.exports = {
    listar,
    cadastrar,
    buscarPorId,
    editar,
    excluir
};
