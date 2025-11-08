
const BaseController = require('./BaseController');
const ProjetoModel = require('../models/ProjetoModel');
const ProjetoValidator = require('../validators/ProjetoValidator');
const validator = require('../middlewares/validator');

class ProjetoController extends BaseController {
    constructor() {
        super(ProjetoModel);
        this.setupSpecificRoutes();
    }

    setupSpecificRoutes() {
        // Sobrescreve a rota POST para incluir validação de criação
        this.router.post('/', validator(ProjetoValidator.create), (req, res) => this.create(req, res));

        // Sobrescreve a rota PUT para incluir validação de atualização
        this.router.put('/:id', this.validateId, validator(ProjetoValidator.update), (req, res) => this.update(req, res));
    }
}

module.exports = new ProjetoController();
