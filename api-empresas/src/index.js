
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");

// Importando os controllers
const DepartamentoController = require("./controllers/DepartamentoController");
const CargoController = require("./controllers/CargoController");
const FuncionarioController = require("./controllers/FuncionarioController");
const ProjetoController = require("./controllers/ProjetoController");
const TarefaController = require("./controllers/TarefaController");

// Configuração do App
const app = express();
app.use(express.json());

// Conexão com o MongoDB Atlas
const { DB_USER, DB_PASS, DB_HOST, DB_NAME } = process.env;
// A string de conexão é montada para o formato de cluster do Atlas
const mongoURI = `mongodb+srv://${DB_USER}:${DB_PASS}@${DB_HOST}/${DB_NAME}?retryWrites=true&w=majority`;

// O mongoose.connect não suporta mais as opções useNewUrlParser e useUnifiedTopology por padrão.
// Removendo-as para evitar warnings.
mongoose.connect(mongoURI)
    .then(() => console.log("Conectado ao MongoDB Atlas!"))
    .catch(err => console.error("Erro ao conectar ao MongoDB:", err));

// Rotas da API
app.get("/", (req, res) => {
    res.status(200).json({ message: "API de Gerenciamento de Projetos e Tarefas no ar!" });
});

app.use("/departamentos", DepartamentoController.getRouter());
app.use("/cargos", CargoController.getRouter());
app.use("/funcionarios", FuncionarioController.getRouter());
app.use("/projetos", ProjetoController.getRouter());
app.use("/tarefas", TarefaController.getRouter());

// Middleware para tratamento de erros 404 (Not Found)
app.use((req, res, next) => {
    res.status(404).json({ message: "Rota não encontrada." });
});

// Middleware para tratamento de outros erros do servidor
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: "Ocorreu um erro interno no servidor." });
});


// Iniciando o servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});
