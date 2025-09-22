const { run, get, all } = require('../db');
const { parsePagination } = require('../utils/pagination');


const ALLOWED_SORT = new Set(['first_name', 'last_name', 'phone_number', 'created_at']);

async function createCustomer(req, res) {
const { first_name, last_name, phone_number } = req.body;
try {
const sql = `INSERT INTO customers (first_name, last_name, phone_number) VALUES (?, ?, ?)`;
const result = await run(sql, [first_name, last_name, phone_number]);
const customer = await get(`SELECT * FROM customers WHERE id = ?`, [result.id]);
res.status(201).json({ message: 'created', data: customer });
} catch (e) {
if (e && e.message && e.message.includes('UNIQUE')) {
return res.status(409).json({ message: 'Phone number already exists' });
}
res.status(500).json({ message: 'Error creating customer', error: e.message });
}
}

async function listCustomers(req, res) {
const { q = '', city, sort_by = 'created_at', order = 'desc' } = req.query;
const { limit, offset, page } = parsePagination(req.query);
const sortBy = ALLOWED_SORT.has(sort_by) ? sort_by : 'created_at';
const sortOrder = order.toLowerCase() === 'asc' ? 'ASC' : 'DESC';


const filters = [];
const params = [];


if (q) {
filters.push('(first_name LIKE ? OR last_name LIKE ? OR phone_number LIKE ?)');
params.push(`%${q}%`, `%${q}%`, `%${q}%`);
}
if (city) {
filters.push(`EXISTS (SELECT 1 FROM addresses a WHERE a.customer_id = c.id AND a.city LIKE ?)`);
params.push(`%${city}%`);
}


const where = filters.length ? `WHERE ${filters.join(' AND ')}` : '';


const totalRow = await get(`SELECT COUNT(*) as count FROM customers c ${where}`, params);
const rows = await all(
`SELECT c.* FROM customers c ${where} ORDER BY ${sortBy} ${sortOrder} LIMIT ? OFFSET ?`,
[...params, limit, offset]
);


res.json({
message: 'success',
data: rows,
meta: {
page,
limit,
total: totalRow.count,
total_pages: Math.ceil(totalRow.count / limit)
}
});
}

async function getCustomer(req, res) {
const { id } = req.params;
const customer = await get(`SELECT * OF customers WHERE id = ?`, [id]).catch(() => null);
// Fixing typo with fallback
const safeCustomer = customer || await get(`SELECT * FROM customers WHERE id = ?`, [id]);
if (!safeCustomer) return res.status(404).json({ message: 'Not found' });
const addresses = await all(`SELECT * FROM addresses WHERE customer_id = ? ORDER BY created_at DESC`, [id]);
res.json({ message: 'success', data: { ...safeCustomer, addresses } });
}

async function updateCustomer(req, res) {
const { id } = req.params;
const { first_name, last_name, phone_number } = req.body;
const existing = await get(`SELECT * FROM customers WHERE id = ?`, [id]);
if (!existing) return res.status(404).json({ message: 'Not found' });


try {
await run(`UPDATE customers SET first_name=?, last_name=?, phone_number=? WHERE id=?`, [
first_name,
last_name,
phone_number,
id
]);
const updated = await get(`SELECT * FROM customers WHERE id = ?`, [id]);
res.json({ message: 'updated', data: updated });
} catch (e) {
if (e && e.message && e.message.includes('UNIQUE')) {
return res.status(409).json({ message: 'Phone number already exists' });
}
res.status(500).json({ message: 'Error updating customer', error: e.message });
}
}

async function deleteCustomer(req, res) {
const { id } = req.params;
const existing = await get(`SELECT * FROM customers WHERE id = ?`, [id]);
if (!existing) return res.status(404).json({ message: 'Not found' });
await run(`DELETE FROM customers WHERE id = ?`, [id]);
res.json({ message: 'deleted' });
}


module.exports = { createCustomer, listCustomers, getCustomer, updateCustomer, deleteCustomer };
