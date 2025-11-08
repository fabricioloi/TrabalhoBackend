
const yup = require('yup');

const CargoValidator = {
    create: yup.object().shape({
        nome: yup.string().required('O nome do cargo é obrigatório.'),
        descricao: yup.string().required('A descrição do cargo é obrigatória.'),
        salario: yup.number()
            .required('O salário é obrigatório.')
            .min(1518.00, 'O salário mínimo deve ser R$ 1.518,00.')
    }),
    update: yup.object().shape({
        nome: yup.string(),
        descricao: yup.string(),
        salario: yup.number().min(1518.00, 'O salário mínimo deve ser R$ 1.518,00.')
    })
};

module.exports = CargoValidator;
