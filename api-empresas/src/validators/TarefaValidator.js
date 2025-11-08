
const yup = require('yup');
const mongoose = require('mongoose');

const TarefaValidator = {
    create: yup.object().shape({
        titulo: yup.string().required('O título da tarefa é obrigatório.'),
        descricao: yup.string().required('A descrição da tarefa é obrigatória.'),
        dataInicio: yup.date().required('A data de início é obrigatória.'),
        dataFim: yup.date()
            .required('A data de fim é obrigatória.')
            .min(yup.ref('dataInicio'), 'A data de fim deve ser posterior à data de início.'),
        responsavel: yup.string()
            .required('O responsável é obrigatório.')
            .test('is-objectid', 'ID de Responsável inválido.', (value) => mongoose.Types.ObjectId.isValid(value)),
        projeto: yup.string()
            .required('O projeto é obrigatório.')
            .test('is-objectid', 'ID de Projeto inválido.', (value) => mongoose.Types.ObjectId.isValid(value))
    }),
    update: yup.object().shape({
        titulo: yup.string(),
        descricao: yup.string(),
        dataInicio: yup.date(),
        dataFim: yup.date().min(yup.ref('dataInicio'), 'A data de fim deve ser posterior à data de início.'),
        responsavel: yup.string()
            .test('is-objectid', 'ID de Responsável inválido.', (value) => !value || mongoose.Types.ObjectId.isValid(value)),
        projeto: yup.string()
            .test('is-objectid', 'ID de Projeto inválido.', (value) => !value || mongoose.Types.ObjectId.isValid(value))
    })
};

module.exports = TarefaValidator;
