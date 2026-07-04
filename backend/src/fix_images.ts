import pool from './config/db';

async function fallbackImages() {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    
    // 100% bulletproof URLs from Unsplash
    const updates = [
      { title: '%Coldplay%', url: 'https://images.unsplash.com/photo-1540039155732-68473682220e?w=800&q=80' },
      { title: '%Me Before You%', url: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=800&q=80' },
      { title: '%Confessions of a Shopaholic%', url: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80' }
    ];

    for (const u of updates) {
      await client.query(`UPDATE events SET poster_url = $1 WHERE title ILIKE $2`, [u.url, u.title]);
      console.log(`Updated ${u.title}`);
    }

    await client.query('COMMIT');
    console.log('✅ Fallback images applied!');
  } catch (e) {
    await client.query('ROLLBACK');
    console.error(e);
  } finally {
    client.release();
    process.exit(0);
  }
}

fallbackImages();
