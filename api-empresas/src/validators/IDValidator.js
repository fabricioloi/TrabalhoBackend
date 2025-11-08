
const yup = require('yup');
const mongoose = require('mongoose');

const IDValidator = yup.object().shape({
    id: yup.string()
        .required('O ID é obrigatório.')
        .test('is-objectid', 'ID inválido. Deve ser um ObjectId válido.', (value) => {
            return mongoose.Types.ObjectId.isValid(value);
        })
});

module.exports = IDValidator;
