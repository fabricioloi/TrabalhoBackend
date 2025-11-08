
const yup = require('yup');

const DepartamentoValidator = {
    create: yup.object().shape({
        nome: yup.string().required('O nome do departamento é obrigatório.'),
        descricao: yup.string().required('A descrição do departamento é obrigatória.')
    }),
    update: yup.object().shape({
        nome: yup.string(),
        descricao: yup.string()
    })
};

module.exports = DepartamentoValidator;
