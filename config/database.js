
const mysql = require('mysql2');

const conexao = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'root',
    database: 'rota_info_app',
    port: 3306
});

conexao.connect(function (erro) {
    if (erro) {
        console.log('Erro ao conectar com o banco:', erro);
    } else {
        console.log('Conectado ao banco de dados!');
    }
});

module.exports = conexao;
