const fs = require('fs');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();


const DB_PATH = path.join(__dirname, 'database.db');
const db = new sqlite3.Database(DB_PATH);


function runMigrations() {
const schema = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
db.exec(schema, (err) => {
if (err) {
console.error('DB migration error:', err.message);
} else {
console.log('SQLite schema ensured.');
}
});
}


// Promisified helpers
function run(sql, params = []) {
return new Promise((resolve, reject) => {
db.run(sql, params, function (err) {
if (err) return reject(err);
resolve({ id: this.lastID, changes: this.changes });
});
});
}


function get(sql, params = []) {
return new Promise((resolve, reject) => {
db.get(sql, params, (err, row) => {
if (err) return reject(err);
resolve(row);
});
});
}


function all(sql, params = []) {
return new Promise((resolve, reject) => {
db.all(sql, params, (err, rows) => {
if (err) return reject(err);
resolve(rows);
});
});
}


runMigrations();


module.exports = { db, run, get, all };