const validate = (schema, source = 'body') => (req, res, next) => {
try {
const parsed = schema.parse(req[source]);
req[source] = parsed; // overwrite with parsed/coerced values
next();
} catch (err) {
return res.status(400).json({ message: 'Validation error', errors: err.errors });
}
};


module.exports = validate;