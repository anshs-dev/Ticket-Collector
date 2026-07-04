import pool from './config/db';

async function updatePosters() {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    
    const updates = [
      { title: '%Coldplay%', url: 'https://image.tmdb.org/t/p/w500/8tH2rY4o5wE71a3964QO4C2DqE7.jpg' },
      { title: '%Avengers%', url: 'https://image.tmdb.org/t/p/w500/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg' },
      { title: '%Me Before You%', url: 'https://image.tmdb.org/t/p/w500/s2bT29y0ngXxxu2GL8fbV5UU22x.jpg' },
      { title: '%Confessions of a Shopaholic%', url: 'https://image.tmdb.org/t/p/w500/vQifk3Hj6nE0eGthnUARsXWdO3c.jpg' },
      { title: '%The Dark Knight%', url: 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg' },
      { title: '%Inception%', url: 'https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg' },
      { title: '%Interstellar%', url: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg' }
    ];

    for (const u of updates) {
      await client.query(`UPDATE events SET poster_url = $1 WHERE title ILIKE $2`, [u.url, u.title]);
      console.log(`Updated ${u.title}`);
    }

    await client.query('COMMIT');
    console.log('✅ Posters updated!');
  } catch (e) {
    await client.query('ROLLBACK');
    console.error(e);
  } finally {
    client.release();
    process.exit(0);
  }
}

updatePosters();
