import pool from './config/db';

async function run() {
  console.log('🎬 Updating movies and images...');
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    
    await client.query(`
      UPDATE events 
      SET poster_url = 'https://upload.wikimedia.org/wikipedia/en/9/94/Coldplay_-_Music_of_the_Spheres.png' 
      WHERE title ILIKE '%Coldplay%'
    `);
    
    await client.query(`
      UPDATE events 
      SET poster_url = 'https://upload.wikimedia.org/wikipedia/en/3/3b/Avengers_Secret_Wars_logo.png' 
      WHERE title ILIKE '%Avengers%'
    `);

    const orgRes = await client.query(`SELECT id FROM users WHERE role = 'organiser' LIMIT 1`);
    const orgId = orgRes.rows[0]?.id;
    const venueRes = await client.query(`SELECT id FROM venues LIMIT 1`);
    const venueId = venueRes.rows[0]?.id;

    if (!orgId || !venueId) {
      console.log('No organiser or venue found.');
      return;
    }

    const categoriesRes = await client.query(`SELECT id, name FROM seat_categories WHERE venue_id = $1`, [venueId]);
    const categories = categoriesRes.rows;
    const premiumId = categories.find(c => c.name === 'Premium')?.id;
    const standardId = categories.find(c => c.name === 'Standard')?.id;
    const economyId = categories.find(c => c.name === 'Economy')?.id;

    const newMovies = [
      {
        title: 'Me Before You',
        type: 'movie',
        description: "A girl in a small town forms an unlikely bond with a recently-paralyzed man she's taking care of.",
        poster: 'https://upload.wikimedia.org/wikipedia/en/f/fd/Me_Before_You_%28film%29.png',
        date_time: "NOW() + INTERVAL '5 days'",
      },
      {
        title: 'Confessions of a Shopaholic',
        type: 'movie',
        description: 'A college grad lands a job as a financial journalist in New York City to support where she nurtures her shopping addiction.',
        poster: 'https://upload.wikimedia.org/wikipedia/en/5/5e/Confessions_of_a_Shopaholic_poster.jpg',
        date_time: "NOW() + INTERVAL '2 days'",
      },
      {
        title: 'The Dark Knight',
        type: 'movie',
        description: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.',
        poster: 'https://upload.wikimedia.org/wikipedia/en/1/1c/The_Dark_Knight_%282008_film%29.jpg',
        date_time: "NOW() + INTERVAL '10 days'",
      },
      {
        title: 'Inception',
        type: 'movie',
        description: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O., but his tragic past may doom the project and his team to disaster.',
        poster: 'https://upload.wikimedia.org/wikipedia/en/2/2e/Inception_%282010%29_theatrical_poster.jpg',
        date_time: "NOW() + INTERVAL '4 days'",
      },
      {
        title: 'Interstellar',
        type: 'movie',
        description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
        poster: 'https://upload.wikimedia.org/wikipedia/en/b/bc/Interstellar_film_poster.jpg',
        date_time: "NOW() + INTERVAL '15 days'",
      }
    ];

    for (const m of newMovies) {
      const exists = await client.query(`SELECT id FROM events WHERE title = $1`, [m.title]);
      if (exists.rows.length === 0) {
        console.log(`Adding ${m.title}...`);
        const queryText = `
          INSERT INTO events (title, type, description, poster_url, organiser_id, venue_id, date_time, duration_minutes)
          VALUES ($1, $2, $3, $4, $5, $6, ${m.date_time}, 120)
          RETURNING id
        `;
        const evRes = await client.query(queryText, [m.title, m.type, m.description, m.poster, orgId, venueId]);
        const evId = evRes.rows[0].id;
        
        await client.query(`INSERT INTO event_category_prices (event_id, category_id, price) VALUES ($1, $2, $3)`, [evId, premiumId, 450]);
        await client.query(`INSERT INTO event_category_prices (event_id, category_id, price) VALUES ($1, $2, $3)`, [evId, standardId, 250]);
        await client.query(`INSERT INTO event_category_prices (event_id, category_id, price) VALUES ($1, $2, $3)`, [evId, economyId, 150]);

        const seatsWithPrices = await client.query(`
          SELECT vs.id as venue_seat_id, ecp.price
          FROM venue_seats vs
          LEFT JOIN event_category_prices ecp ON ecp.category_id = vs.category_id AND ecp.event_id = $1
          WHERE vs.venue_id = $2
        `, [evId, venueId]);

        for (const seat of seatsWithPrices.rows) {
          await client.query(
            `INSERT INTO show_seats (event_id, venue_seat_id, price) VALUES ($1, $2, $3)`,
            [evId, seat.venue_seat_id, seat.price || 0]
          );
        }
      }
    }

    await client.query('COMMIT');
    console.log('✅ Update complete!');
  } catch (err) {
    await client.query('ROLLBACK');
    console.error('Error:', err);
  } finally {
    client.release();
    process.exit(0);
  }
}

run();
