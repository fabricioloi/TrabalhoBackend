
const yup = require('yup');
const mongoose = require('mongoose');

const FuncionarioValidator = {
    create: yup.object().shape({
        nome: yup.string().required('O nome é obrigatório.'),
        cpf: yup.string().required('O CPF é obrigatório.'),
        email: yup.string().email('Formato de e-mail inválido.').required('O e-mail é obrigatório.'),
        telefone: yup.string().required('O telefone é obrigatório.'),
        dataContratacao: yup.date().required('A data de contratação é obrigatória.'),
        dataNascimento: yup.date().required('A data de nascimento é obrigatória.'),
        genero: yup.string().required('O gênero é obrigatório.'),
        endereco: yup.object().shape({
            cep: yup.string(),
            logradouro: yup.string(),
            numero: yup.string(),
            complemento: yup.string(),
            bairro: yup.string(),
            cidade: yup.string(),
            uf: yup.string()
        }).optional(),
        cargo: yup.string()
            .required('O cargo é obrigatório.')
            .test('is-objectid', 'ID de Cargo inválido.', (value) => mongoose.Types.ObjectId.isValid(value)),
        departamento: yup.string()
            .required('O departamento é obrigatório.')
            .test('is-objectid', 'ID de Departamento inválido.', (value) => mongoose.Types.ObjectId.isValid(value))
    }),
    update: yup.object().shape({
        nome: yup.string(),
        cpf: yup.string(),
        email: yup.string().email('Formato de e-mail inválido.'),
        telefone: yup.string(),
        dataContratacao: yup.date(),
        dataNascimento: yup.date(),
        genero: yup.string(),
        endereco: yup.object().shape({
            cep: yup.string(),
            logradouro: yup.string(),
            numero: yup.string(),
            complemento: yup.string(),
            bairro: yup.string(),
            cidade: yup.string(),
            uf: yup.string()
        }).optional(),
        cargo: yup.string()
            .test('is-objectid', 'ID de Cargo inválido.', (value) => !value || mongoose.Types.ObjectId.isValid(value)),
        departamento: yup.string()
            .test('is-objectid', 'ID de Departamento inválido.', (value) => !value || mongoose.Types.ObjectId.isValid(value))
    })
};

module.exports = FuncionarioValidator;
