const { run, get, all } = require('../db');


async function addAddress(req, res) {
const { id: customer_id } = req.params;
const { address_details, city, state, pin_code } = req.body;


const customer = await get(`SELECT id FROM customers WHERE id = ?`, [customer_id]);
if (!customer) return res.status(404).json({ message: 'Customer not found' });


const result = await run(
`INSERT INTO addresses (customer_id, address_details, city, state, pin_code) VALUES (?, ?, ?, ?, ?)`,
[customer_id, address_details, city, state, pin_code]
);
const address = await get(`SELECT * FROM addresses WHERE id = ?`, [result.id]);
res.status(201).json({ message: 'created', data: address });
}

async function listAddresses(req, res) {
const { id: customer_id } = req.params;
const rows = await all(`SELECT * FROM addresses WHERE customer_id = ? ORDER BY created_at DESC`, [customer_id]);
res.json({ message: 'success', data: rows });
}


async function updateAddress(req, res) {
const { addressId } = req.params;
const existing = await get(`SELECT * FROM addresses WHERE id = ?`, [addressId]);
if (!existing) return res.status(404).json({ message: 'Not found' });


const { address_details, city, state, pin_code } = req.body;
await run(
`UPDATE addresses SET address_details=?, city=?, state=?, pin_code=? WHERE id=?`,
[address_details, city, state, pin_code, addressId]
);
const updated = await get(`SELECT * FROM addresses WHERE id = ?`, [addressId]);
res.json({ message: 'updated', data: updated });
}

async function deleteAddress(req, res) {
const { addressId } = req.params;
const existing = await get(`SELECT * FROM addresses WHERE id = ?`, [addressId]);
if (!existing) return res.status(404).json({ message: 'Not found' });
await run(`DELETE FROM addresses WHERE id = ?`, [addressId]);
res.json({ message: 'deleted' });
}


module.exports = { addAddress, listAddresses, updateAddress, deleteAddress };
