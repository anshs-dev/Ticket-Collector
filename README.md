# 🎟️ TicketCollector

A full-stack, blazing-fast event ticketing platform featuring a real-time interactive seat selection map, concurrency-safe transactions, dynamic pricing, automated waitlists, and instant delivery of QR-code tickets to users' inboxes. 

This repository features a **sleek dark mode design with neon green accents**.

## 🚀 Features

- **Real-Time Interactive Seat Map**: Select your seats visually, with real-time status updates (Available, Held, Booked).
- **Concurrency-Safe Booking**: Robust PostgreSQL row-level locks prevent multiple users from booking the same seat at the exact same millisecond.
- **Automated Waitlists**: If an event is sold out, users can join a waitlist. If a booking is cancelled, the system automatically emails the next person in line with a 1-hour secure claim token!
- **Email Delivery via Webhooks**: Instant email delivery of QR code tickets through a Google Apps Script Webhook integration.
- **Sleek UI/UX**: Completely responsive, high-contrast dark mode design with stunning hover animations.

## 🛠️ Tech Stack

- **Frontend**: React (Vite), TypeScript, Lucide Icons
- **Backend**: Node.js, Express, TypeScript
- **Database**: PostgreSQL (hosted on Render)
- **Emails**: Google Apps Script & Gmail

## 📦 Getting Started

### 1. Database Setup
1. Create a PostgreSQL database on [Render](https://render.com).
2. Grab the External Database URL.
3. In the `backend` folder, copy `.env.example` to `.env` and set `DATABASE_URL="your-render-url?sslmode=require"`.
4. Run `npm run db:migrate` and `npm run db:seed`.

### 2. Run the Backend
```bash
cd backend
npm install
npm run dev
```

### 3. Run the Frontend
```bash
cd frontend
npm install
npm run dev
```

## 📸 Screenshots

*(Add screenshots of your stunning new neon green UI here!)*

## 🤝 Contributing

Feel free to fork this project and submit a PR if you have features to add!
