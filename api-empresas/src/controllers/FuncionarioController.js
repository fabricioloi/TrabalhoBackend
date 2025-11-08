
const BaseController = require('./BaseController');
const FuncionarioModel = require('../models/FuncionarioModel');
const FuncionarioValidator = require('../validators/FuncionarioValidator');
const validator = require('../middlewares/validator');

class FuncionarioController extends BaseController {
    constructor() {
        super(FuncionarioModel, ['cargo', 'departamento']);
        this.setupSpecificRoutes();
    }

    setupSpecificRoutes() {
        // Sobrescreve a rota POST para incluir validação de criação
        this.router.post('/', validator(FuncionarioValidator.create), (req, res) => this.create(req, res));

        // Sobrescreve a rota PUT para incluir validação de atualização
        this.router.put('/:id', this.validateId, validator(FuncionarioValidator.update), (req, res) => this.update(req, res));
    }
}

module.exports = new FuncionarioController();
