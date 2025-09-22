const express = require('express');
const { z } = require('zod');
const validate = require('../middleware/validate');
const ctrl = require('../controllers/addresses');


const router = express.Router();


const addrSchema = z.object({
address_details: z.string().min(3),
city: z.string().min(1),
state: z.string().min(1),
pin_code: z.string().min(4)
});


router.post('/customers/:id/addresses', validate(addrSchema), ctrl.addAddress);
router.get('/customers/:id/addresses', ctrl.listAddresses);
router.put('/addresses/:addressId', validate(addrSchema), ctrl.updateAddress);
router.delete('/addresses/:addressId', ctrl.deleteAddress);


module.exports = router;