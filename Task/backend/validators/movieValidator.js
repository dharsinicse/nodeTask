const Joi = require("joi");

const movieValidationSchema = Joi.object({
    title: Joi.string().required(),
    year: Joi.number().required(),
    plot: Joi.string().required(),
    language: Joi.string().allow("").optional()
});

module.exports = movieValidationSchema;