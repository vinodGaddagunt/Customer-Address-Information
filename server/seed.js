const { run } = require('./db');

async function seed() {
  console.log('Seeding database...');

  // Clear old data
  await run('DELETE FROM addresses');
  await run('DELETE FROM customers');

  // Insert customers
  const customers = [
    { first_name: 'John', last_name: 'Doe', phone_number: '9876543210', city: 'Springfield' },
    { first_name: 'Jane', last_name: 'Smith', phone_number: '9123456780', city: 'Metropolis' },
    { first_name: 'Alice', last_name: 'Johnson', phone_number: '9988776655', city: 'Gotham' },
    { first_name: 'Bob', last_name: 'Williams', phone_number: '8899776655', city: 'Star City' },
    { first_name: 'Charlie', last_name: 'Brown', phone_number: '9090909090', city: 'Central City' },
    { first_name: 'Diana', last_name: 'Prince', phone_number: '9191919191', city: 'Themyscira' },
    { first_name: 'Clark', last_name: 'Kent', phone_number: '9292929292', city: 'Smallville' },
    { first_name: 'Bruce', last_name: 'Wayne', phone_number: '9393939393', city: 'Gotham' },
    { first_name: 'Peter', last_name: 'Parker', phone_number: '9494949494', city: 'New York' },
    { first_name: 'Tony', last_name: 'Stark', phone_number: '9595959595', city: 'Malibu' },
  ];


  for (const c of customers) {
    const { id } = await run(
      `INSERT INTO customers (first_name, last_name, phone_number) VALUES (?, ?, ?)`,
      [c.first_name, c.last_name, c.phone_number]
    );

    // Insert 2 addresses per customer
    await run(
      `INSERT INTO addresses (customer_id, address_details, city, state, pin_code)
       VALUES (?, ?, ?, ?, ?)`,
      [id, '123 Main St', 'Springfield', 'IL', '62701']
    );
    await run(
      `INSERT INTO addresses (customer_id, address_details, city, state, pin_code)
       VALUES (?, ?, ?, ?, ?)`,
      [id, '456 Market Ave', 'Metropolis', 'NY', '10001']
    );
  }

  console.log('✅ Database seeded successfully');
}

seed().catch(err => console.error('❌ Seed error:', err));
