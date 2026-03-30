import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: ShineBuddyLanding,
})

const services = [
  { icon: '🏠', name: 'Room Cleaning', desc: 'Thorough cleaning of bedrooms, living areas, and all rooms in your home.' },
  { icon: '🍳', name: 'Kitchen Cleaning', desc: 'Deep clean of counters, appliances, cabinets, and all kitchen surfaces.' },
  { icon: '🛋️', name: 'Sofa & Carpet Cleaning', desc: 'Professional fabric and carpet cleaning to remove stains and odors.' },
  { icon: '🧹', name: 'Deep Cleaning', desc: 'Comprehensive top-to-bottom cleaning for a spotlessly fresh home.' },
  { icon: '👕', name: 'Washing & Ironing', desc: 'Laundry washing and professional ironing for all your garments.' },
]

function ShineBuddyLanding() {
  return (
    <div style={{ fontFamily: 'system-ui, -apple-system, sans-serif', color: '#1a1a1a' }}>
      {/* Header */}
      <header style={{ background: '#00a86b', padding: '16px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 100, boxShadow: '0 2px 8px rgba(0,168,107,0.3)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontSize: '28px' }}>✨</span>
          <span style={{ color: 'white', fontWeight: 700, fontSize: '20px', letterSpacing: '-0.3px' }}>ShineBuddy</span>
        </div>
        <a
          href="https://wa.me/971588180723"
          target="_blank"
          rel="noopener noreferrer"
          style={{ background: '#25D366', color: 'white', padding: '8px 18px', borderRadius: '24px', textDecoration: 'none', fontWeight: 600, fontSize: '14px', display: 'flex', alignItems: 'center', gap: '6px' }}
        >
          <span>💬</span> Book Now
        </a>
      </header>

      {/* Hero */}
      <section style={{ background: 'linear-gradient(135deg, #00a86b 0%, #007a4e 100%)', color: 'white', padding: '80px 24px 90px', textAlign: 'center' }}>
        <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 800, margin: '0 0 16px', lineHeight: 1.1 }}>
          ShineBuddy Cleaning Services ✨
        </h1>
        <p style={{ fontSize: 'clamp(1.1rem, 2.5vw, 1.4rem)', margin: '0 0 40px', opacity: 0.9, fontWeight: 400 }}>
          Clean Home, Happy Life
        </p>
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a
            href="https://wa.me/971588180723"
            target="_blank"
            rel="noopener noreferrer"
            style={{ background: '#25D366', color: 'white', padding: '14px 32px', borderRadius: '30px', textDecoration: 'none', fontWeight: 700, fontSize: '16px', display: 'flex', alignItems: 'center', gap: '8px', boxShadow: '0 4px 16px rgba(37,211,102,0.4)' }}
          >
            <span>📱</span> WhatsApp Us
          </a>
          <a
            href="tel:0588180723"
            style={{ background: 'rgba(255,255,255,0.15)', color: 'white', padding: '14px 32px', borderRadius: '30px', textDecoration: 'none', fontWeight: 700, fontSize: '16px', border: '2px solid rgba(255,255,255,0.5)', display: 'flex', alignItems: 'center', gap: '8px', backdropFilter: 'blur(4px)' }}
          >
            <span>📞</span> Call Us
          </a>
        </div>
      </section>

      {/* Services */}
      <section style={{ padding: '72px 24px', background: '#f9fafb' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', fontWeight: 800, marginBottom: '8px', color: '#00a86b' }}>Our Services</h2>
          <p style={{ textAlign: 'center', color: '#666', marginBottom: '48px', fontSize: '16px' }}>Everything you need for a spotless home</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
            {services.map((s) => (
              <div
                key={s.name}
                style={{ background: 'white', borderRadius: '16px', padding: '28px 20px', textAlign: 'center', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', border: '1px solid #e8f5ef', transition: 'transform 0.2s' }}
              >
                <div style={{ fontSize: '40px', marginBottom: '14px' }}>{s.icon}</div>
                <h3 style={{ fontWeight: 700, fontSize: '16px', marginBottom: '8px', color: '#1a1a1a' }}>{s.name}</h3>
                <p style={{ fontSize: '14px', color: '#666', lineHeight: 1.5, margin: 0 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section style={{ padding: '72px 24px', background: 'white' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', fontWeight: 800, marginBottom: '8px', color: '#00a86b' }}>Simple, Transparent Pricing</h2>
          <p style={{ color: '#666', marginBottom: '48px', fontSize: '16px' }}>No hidden fees. Pay only after the job is done.</p>
          <div style={{ background: 'linear-gradient(135deg, #00a86b 0%, #007a4e 100%)', borderRadius: '24px', padding: '48px 32px', color: 'white', boxShadow: '0 8px 32px rgba(0,168,107,0.25)' }}>
            <div style={{ fontSize: '72px', fontWeight: 800, lineHeight: 1, marginBottom: '4px' }}>AED 25</div>
            <div style={{ fontSize: '20px', opacity: 0.85, marginBottom: '36px' }}>per hour</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', textAlign: 'left', maxWidth: '320px', margin: '0 auto' }}>
              {[
                { icon: '⏱️', text: 'Minimum 2 hours booking' },
                { icon: '✅', text: 'Pay after service — no upfront payment' },
                { icon: '🔒', text: 'No hidden charges' },
              ].map((item) => (
                <div key={item.text} style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'rgba(255,255,255,0.12)', borderRadius: '10px', padding: '12px 16px' }}>
                  <span style={{ fontSize: '20px' }}>{item.icon}</span>
                  <span style={{ fontWeight: 500 }}>{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section style={{ padding: '72px 24px', background: '#f9fafb' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', fontWeight: 800, marginBottom: '8px', color: '#00a86b' }}>About ShineBuddy</h2>
          <p style={{ textAlign: 'center', color: '#666', marginBottom: '48px', fontSize: '16px' }}>Why Abu Dhabi families trust us</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
            {[
              { icon: '🏆', title: 'Professional', desc: 'Trained and experienced cleaners who take pride in every job they do.' },
              { icon: '🤝', title: 'Reliable', desc: 'We show up on time, every time. Your schedule is important to us.' },
              { icon: '💚', title: 'Affordable', desc: 'High quality cleaning at a fair price. No surprises, no hidden fees.' },
              { icon: '📍', title: 'Local to Abu Dhabi', desc: 'Proudly serving families and homes across Abu Dhabi.' },
            ].map((item) => (
              <div key={item.title} style={{ background: 'white', borderRadius: '16px', padding: '28px 24px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', border: '1px solid #e8f5ef' }}>
                <div style={{ fontSize: '36px', marginBottom: '12px' }}>{item.icon}</div>
                <h3 style={{ fontWeight: 700, fontSize: '17px', marginBottom: '8px', color: '#00a86b' }}>{item.title}</h3>
                <p style={{ fontSize: '14px', color: '#555', lineHeight: 1.6, margin: 0 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking / Contact */}
      <section style={{ padding: '80px 24px', background: 'linear-gradient(135deg, #00a86b 0%, #007a4e 100%)', textAlign: 'center', color: 'white' }}>
        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 800, marginBottom: '12px' }}>Ready for a Cleaner Home?</h2>
        <p style={{ fontSize: '18px', opacity: 0.9, marginBottom: '40px' }}>Contact us today to book your first cleaning session!</p>
        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '32px' }}>
          <a
            href="https://wa.me/971588180723"
            target="_blank"
            rel="noopener noreferrer"
            style={{ background: '#25D366', color: 'white', padding: '16px 36px', borderRadius: '30px', textDecoration: 'none', fontWeight: 700, fontSize: '18px', display: 'flex', alignItems: 'center', gap: '10px', boxShadow: '0 6px 20px rgba(37,211,102,0.4)' }}
          >
            <span style={{ fontSize: '22px' }}>💬</span> WhatsApp: 0588180723
          </a>
        </div>
        <a
          href="tel:0588180723"
          style={{ color: 'rgba(255,255,255,0.85)', fontSize: '16px', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '6px', borderBottom: '1px solid rgba(255,255,255,0.4)', paddingBottom: '2px' }}
        >
          📞 Call: 0588180723
        </a>
      </section>

      {/* Footer */}
      <footer style={{ background: '#0a3d26', color: 'rgba(255,255,255,0.6)', textAlign: 'center', padding: '24px 16px', fontSize: '14px' }}>
        <p style={{ margin: 0 }}>© 2024 ShineBuddy Cleaning Services · Abu Dhabi, UAE · <span style={{ color: '#25D366' }}>✨ Clean Home, Happy Life</span></p>
      </footer>
    </div>
  )
}
