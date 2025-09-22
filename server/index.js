const express = require('express');
const cors = require('cors');
const { db } = require('./db');


const app = express();
app.use(cors());
app.use(express.json());


app.get('/', (_, res) => res.json({ message: 'Qwipo API OK' }));


app.use('/api/customers', require('./routes/customers'));
app.use('/api', require('./routes/addresses'));


// Basic error handler
app.use((err, req, res, next) => {
console.error(err);
res.status(500).json({ message: 'Internal server error' });
});


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));