
const mongoose = require('mongoose');
const IDValidator = require('../validators/IDValidator');
const validator = require('../middlewares/validator');

class BaseController {
    constructor(Model, populateFields = []) {
        this.Model = Model;
        this.populateFields = populateFields;
        this.router = require('express').Router();
        this.setupRoutes();
    }

    // Middleware para validar o ID
    validateId = validator(IDValidator, 'params');

    // GET /entidade - Listar todos
    async list(req, res) {
        try {
            const data = await this.Model.find().populate(this.populateFields);
            return res.status(200).json(data);
        } catch (error) {
            console.error(error);
            return res.status(500).json({ message: 'Erro ao listar dados.' });
        }
    }

    // GET /entidade/:id - Buscar por ID
    async getById(req, res) {
        try {
            const { id } = req.params;
            const data = await this.Model.findById(id).populate(this.populateFields);

            if (!data) {
                return res.status(404).json({ message: `${this.Model.modelName} não encontrado.` });
            }

            return res.status(200).json(data);
        } catch (error) {
            console.error(error);
            return res.status(500).json({ message: 'Erro ao buscar dado por ID.' });
        }
    }

    // POST /entidade - Criar
    async create(req, res) {
        try {
            const data = await this.Model.create(req.body);
            // Popula os campos antes de retornar a resposta
            const populatedData = await this.Model.findById(data._id).populate(this.populateFields);
            return res.status(201).json(populatedData);
        } catch (error) {
            console.error(error);
            // Erro de validação do Mongoose (ex: campos required)
            if (error instanceof mongoose.Error.ValidationError) {
                return res.status(400).json({ message: 'Erro de validação do Mongoose', errors: error.errors });
            }
            return res.status(500).json({ message: 'Erro ao criar dado.' });
        }
    }

    // PUT /entidade/:id - Atualizar
    async update(req, res) {
        try {
            const { id } = req.params;
            const data = await this.Model.findByIdAndUpdate(id, req.body, { new: true, runValidators: true }).populate(this.populateFields);

            if (!data) {
                return res.status(404).json({ message: `${this.Model.modelName} não encontrado.` });
            }

            return res.status(200).json(data);
        } catch (error) {
            console.error(error);
            if (error instanceof mongoose.Error.ValidationError) {
                return res.status(400).json({ message: 'Erro de validação do Mongoose', errors: error.errors });
            }
            return res.status(500).json({ message: 'Erro ao atualizar dado.' });
        }
    }

    // DELETE /entidade/:id - Remover
    async delete(req, res) {
        try {
            const { id } = req.params;
            const data = await this.Model.findByIdAndDelete(id);

            if (!data) {
                return res.status(404).json({ message: `${this.Model.modelName} não encontrado.` });
            }

            return res.status(204).send(); // 204 No Content
        } catch (error) {
            console.error(error);
            return res.status(500).json({ message: 'Erro ao deletar dado.' });
        }
    }

    // Configuração das rotas
    setupRoutes() {
        // Rotas que não precisam de validação de ID no params
        this.router.get('/', (req, res) => this.list(req, res));
        this.router.post('/', (req, res) => this.create(req, res));

        // Rotas que precisam de validação de ID no params
        this.router.get('/:id', this.validateId, (req, res) => this.getById(req, res));
        this.router.put('/:id', this.validateId, (req, res) => this.update(req, res));
        this.router.delete('/:id', this.validateId, (req, res) => this.delete(req, res));
    }

    getRouter() {
        return this.router;
    }
}

module.exports = BaseController;
