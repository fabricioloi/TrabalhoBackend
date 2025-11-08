
const validator = (schema, source = 'body') => async (req, res, next) => {
    try {
        await schema.validate(req[source], { abortEarly: false });
        next();
    } catch (error) {
        if (error.name === 'ValidationError') {
            const errors = error.inner.map(err => ({
                path: err.path,
                message: err.message
            }));
            return res.status(400).json({
                message: 'Erro de validação',
                errors
            });
        }
        next(error);
    }
};

module.exports = validator;
