export default function Footer() {
  return (
    <footer style={{
      background: 'var(--bg-secondary)',
      borderTop: '1px solid var(--border-subtle)',
      padding: '24px',
      textAlign: 'center',
      color: 'var(--text-secondary)',
      fontSize: '14px',
      marginTop: 'auto'
    }}>
      <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
        <div>
          🎟️ <strong>TicketCollector</strong>
        </div>
        <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: 4 }}>
          © 2026 TicketCollector. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

