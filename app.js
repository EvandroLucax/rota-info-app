
const express = require('express');
const app = express();

const rotas = require('./routes');

app.set('view engine', 'ejs');
app.set('views', './views');

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(express.static('public'));

app.use('/', rotas);

app.get('/', function (req, res) {
    res.render('index');
});

app.listen(3000, function () {
    console.log('Servidor iniciado em http://localhost:3000');
});
