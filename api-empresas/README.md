# API de Gerenciamento de Projetos e Tarefas

Este projeto implementa uma API RESTful completa para gerenciamento de projetos, tarefas, funcionários, cargos e departamentos, conforme as especificações do exercício prático.

## Tecnologias Utilizadas

*   **Node.js**
*   **Express**: Framework web para Node.js.
*   **Mongoose**: Modelagem de objetos para MongoDB.
*   **MongoDB Atlas**: Banco de dados NoSQL.
*   **Yup**: Validação de schemas.
*   **Dotenv**: Gerenciamento de variáveis de ambiente.
*   **Nodemon**: Monitoramento de alterações para desenvolvimento.

## Estrutura do Projeto

O projeto segue o padrão **MVC (Model-View-Controller)**:

```
api-empresas/
├─ src/
│ ├─ index.js              # Servidor principal, conexão com DB e rotas
│ ├─ models/               # Schemas do Mongoose (Modelos de dados)
│ ├─ controllers/          # Lógica de negócio e rotas (Controllers)
│ ├─ validators/           # Schemas de validação com Yup
│ └─ middlewares/          # Middlewares, como o de validação
├─ .env                    # Variáveis de ambiente (ignorado pelo Git)
├─ .gitignore              # Arquivos a serem ignorados pelo Git
└─ package.json            # Dependências e scripts
```

## Configuração e Execução

### 1. Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto e preencha com suas credenciais do MongoDB Atlas:

```env
DB_USER=seu_usuario_mongodb
DB_PASS=sua_senha_mongodb
DB_HOST=seu_host_mongodb
DB_NAME=nome_do_banco
```

**Atenção:** As credenciais fornecidas no arquivo `.env` atual são placeholders. Você **deve** substituí-las pelas suas credenciais reais para que a API funcione.

### 2. Instalação de Dependências

```bash
npm install
```

### 3. Execução

```bash
npm start
```

O servidor será iniciado na porta `3000` (ou na porta definida pela variável de ambiente `PORT`).

## Endpoints da API

Todos os endpoints são acessados através da URL base `http://localhost:3000/`.

| Entidade | Rota Base | Operações (CRUD) |
| :--- | :--- | :--- |
| Departamento | `/departamentos` | `POST`, `GET`, `GET/:id`, `PUT/:id`, `DELETE/:id` |
| Cargo | `/cargos` | `POST`, `GET`, `GET/:id`, `PUT/:id`, `DELETE/:id` |
| Funcionário | `/funcionarios` | `POST`, `GET`, `GET/:id`, `PUT/:id`, `DELETE/:id` |
| Projeto | `/projetos` | `POST`, `GET`, `GET/:id`, `PUT/:id`, `DELETE/:id` |
| Tarefa | `/tarefas` | `POST`, `GET`, `GET/:id`, `PUT/:id`, `DELETE/:id` |

### Detalhes Importantes

*   **Validação:** Todas as rotas de `POST` e `PUT` possuem validação de dados usando **Yup** (incluindo validação de formato de e-mail, salário mínimo e datas).
*   **Relacionamentos:** As rotas de `GET` para `Funcionário` e `Tarefa` utilizam o método `.populate()` do Mongoose para retornar os dados completos dos objetos relacionados (`Cargo`, `Departamento`, `Responsável`, `Projeto`).
*   **Ordem de Criação:** É necessário criar `Departamentos` e `Cargos` antes de criar `Funcionários`. Da mesma forma, é necessário ter `Funcionários` e `Projetos` antes de criar `Tarefas`.
*   **Validação de ID:** O ID de referência deve ser um `ObjectId` válido do MongoDB.

## Modelagem de Dados

A modelagem segue as especificações do exercício:

*   **DEPARTAMENTO**: `nome`, `descricao`
*   **CARGO**: `nome`, `descricao`, `salario` (mínimo R$ 1.518,00)
*   **FUNCIONARIO**: `nome`, `cpf`, `email`, `telefone`, `dataContratacao`, `dataNascimento`, `genero`, `endereco` (opcional), `cargo` (referência), `departamento` (referência)
*   **PROJETO**: `nome`, `descricao`, `dataInicio`, `dataFim`
*   **TAREFA**: `titulo`, `descricao`, `dataInicio`, `dataFim`, `responsavel` (referência), `projeto` (referência)
