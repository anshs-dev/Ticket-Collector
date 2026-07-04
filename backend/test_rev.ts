import pool from './src/config/db';
async function test() {
  const query = `
    SELECT e.title,
           COUNT(DISTINCT b.id) FILTER (WHERE b.status = 'confirmed') as confirmed_bookings,
           COALESCE(SUM(b.total_price) FILTER (WHERE b.status = 'confirmed'), 0) as total_revenue
    FROM events e
    LEFT JOIN bookings b ON b.event_id = e.id
    GROUP BY e.id, e.title
  `;
  const res = await pool.query(query);
  console.log(res.rows);
  process.exit(0);
}
test();
