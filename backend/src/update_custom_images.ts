import pool from './config/db';

async function updateCustomImages() {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    
    const updates = [
      { title: '%Coldplay%', url: '/images/coldplay.jpg' },
      { title: '%Me Before You%', url: '/images/mebeforeyou.png' },
      { title: '%Confessions of a Shopaholic%', url: '/images/shopaholic.png' }
    ];

    for (const u of updates) {
      await client.query(`UPDATE events SET poster_url = $1 WHERE title ILIKE $2`, [u.url, u.title]);
      console.log(`Updated ${u.title}`);
    }

    await client.query('COMMIT');
    console.log('✅ Custom images applied to DB!');
  } catch (e) {
    await client.query('ROLLBACK');
    console.error(e);
  } finally {
    client.release();
    process.exit(0);
  }
}

updateCustomImages();
