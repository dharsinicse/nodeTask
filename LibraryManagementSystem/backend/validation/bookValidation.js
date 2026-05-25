const Joi = require("joi");
const bookSchema = Joi.object({
    bookName: Joi.string().required(),
    author: Joi.string().required(),
    price: Joi.number().required()
});
module.exports = bookSchema;