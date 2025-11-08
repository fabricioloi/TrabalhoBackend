
const BaseController = require('./BaseController');
const CargoModel = require('../models/CargoModel');
const CargoValidator = require('../validators/CargoValidator');
const validator = require('../middlewares/validator');

class CargoController extends BaseController {
    constructor() {
        super(CargoModel);
        this.setupSpecificRoutes();
    }

    setupSpecificRoutes() {
        // Sobrescreve a rota POST para incluir validação de criação
        this.router.post('/', validator(CargoValidator.create), (req, res) => this.create(req, res));

        // Sobrescreve a rota PUT para incluir validação de atualização
        this.router.put('/:id', this.validateId, validator(CargoValidator.update), (req, res) => this.update(req, res));
    }
}

module.exports = new CargoController();
