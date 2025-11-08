
const BaseController = require('./BaseController');
const TarefaModel = require('../models/TarefaModel');
const TarefaValidator = require('../validators/TarefaValidator');
const validator = require('../middlewares/validator');

class TarefaController extends BaseController {
    constructor() {
        super(TarefaModel, ['responsavel', 'projeto']);
        this.setupSpecificRoutes();
    }

    setupSpecificRoutes() {
        // Sobrescreve a rota POST para incluir validação de criação
        this.router.post('/', validator(TarefaValidator.create), (req, res) => this.create(req, res));

        // Sobrescreve a rota PUT para incluir validação de atualização
        this.router.put('/:id', this.validateId, validator(TarefaValidator.update), (req, res) => this.update(req, res));
    }
}

module.exports = new TarefaController();
