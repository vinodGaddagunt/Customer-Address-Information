const express = require('express');
const { z } = require('zod');
const validate = require('../middleware/validate');
const ctrl = require('../controllers/customers');


const router = express.Router();


const createUpdateSchema = z.object({
first_name: z.string().min(1),
last_name: z.string().min(1),
phone_number: z.string().min(7).max(20)
});


const querySchema = z.object({
q: z.string().optional().default(''),
city: z.string().optional(),
sort_by: z.enum(['first_name', 'last_name', 'phone_number', 'created_at']).optional().default('created_at'),
order: z.enum(['asc', 'desc']).optional().default('desc'),
page: z.coerce.number().optional(),
limit: z.coerce.number().optional()
});


router.post('/', validate(createUpdateSchema), ctrl.createCustomer);
router.get('/', validate(querySchema, 'query'), ctrl.listCustomers);
router.get('/:id', ctrl.getCustomer);
router.put('/:id', validate(createUpdateSchema), ctrl.updateCustomer);
router.delete('/:id', ctrl.deleteCustomer);


module.exports = router;