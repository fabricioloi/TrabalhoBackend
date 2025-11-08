
const BaseController = require('./BaseController');
const DepartamentoModel = require('../models/DepartamentoModel');
const DepartamentoValidator = require('../validators/DepartamentoValidator');
const validator = require('../middlewares/validator');

class DepartamentoController extends BaseController {
    constructor() {
        super(DepartamentoModel);
        this.setupSpecificRoutes();
    }

    setupSpecificRoutes() {
        // Sobrescreve a rota POST para incluir validação de criação
        this.router.post('/', validator(DepartamentoValidator.create), (req, res) => this.create(req, res));

        // Sobrescreve a rota PUT para incluir validação de atualização
        this.router.put('/:id', this.validateId, validator(DepartamentoValidator.update), (req, res) => this.update(req, res));
    }
}

module.exports = new DepartamentoController();
