interface FooterProps {
  onNavigate?: (page: string) => void;
}

const SocialIcon = ({ label }: { label: string }) => (
  <button
    className="text-white/30 hover:text-white transition-colors flex items-center justify-center"
    style={{ width: '32px', height: '32px', border: '1px solid rgba(255,255,255,0.1)', fontSize: '0.5rem', letterSpacing: '0.1em', fontFamily: 'Inter, sans-serif' }}
    aria-label={label}
  >
    {label.slice(0, 2)}
  </button>
);

export default function Footer({ onNavigate }: FooterProps) {
  const nav = onNavigate || (() => {});

  return (
    <footer style={{ background: '#050505', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
      <div className="px-8 md:px-16 py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <button
              onClick={() => nav('home')}
              style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.6rem', fontWeight: 600, letterSpacing: '0.35em', color: '#fff', marginBottom: '16px', display: 'block' }}
            >
              AETERNA
            </button>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.65rem', fontWeight: 200, lineHeight: 1.8, color: 'rgba(255,255,255,0.3)', maxWidth: '220px', letterSpacing: '0.05em' }}>
              Architectural silhouettes and silent luxury for the modern iconoclast. Crafted in Milan, shipped globally.
            </p>
            <div className="flex gap-3 mt-8">
              {['IG', 'TW', 'YT', 'FB'].map((s) => (
                <SocialIcon key={s} label={s} />
              ))}
            </div>
          </div>

          {/* Explore */}
          <div>
            <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.55rem', fontWeight: 400, letterSpacing: '0.25em', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', marginBottom: '20px' }}>
              Explore
            </div>
            {['The Story', 'Sustainability', 'Editorial', 'New Arrivals', 'Our Atelier'].map(link => (
              <div key={link} style={{ marginBottom: '12px' }}>
                <button
                  style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.65rem', fontWeight: 200, letterSpacing: '0.08em', color: 'rgba(255,255,255,0.4)' }}
                  className="hover:text-white transition-colors"
                >
                  {link}
                </button>
              </div>
            ))}
          </div>

          {/* Concierge */}
          <div>
            <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.55rem', fontWeight: 400, letterSpacing: '0.25em', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', marginBottom: '20px' }}>
              Concierge
            </div>
            {['Client Services', 'Boutique Finder', 'Shipping & Returns', 'Size Guide', 'Secure Payment'].map(link => (
              <div key={link} style={{ marginBottom: '12px' }}>
                <button
                  style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.65rem', fontWeight: 200, letterSpacing: '0.08em', color: 'rgba(255,255,255,0.4)' }}
                  className="hover:text-white transition-colors"
                >
                  {link}
                </button>
              </div>
            ))}
          </div>

          {/* Legal */}
          <div>
            <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.55rem', fontWeight: 400, letterSpacing: '0.25em', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', marginBottom: '20px' }}>
              Legal
            </div>
            {['Legal', 'Privacy Policy', 'Terms of Service', 'Cookie Settings', 'Accessibility'].map(link => (
              <div key={link} style={{ marginBottom: '12px' }}>
                <button
                  style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.65rem', fontWeight: 200, letterSpacing: '0.08em', color: 'rgba(255,255,255,0.4)' }}
                  className="hover:text-white transition-colors"
                >
                  {link}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ height: '1px', background: 'rgba(255,255,255,0.05)', margin: '48px 0 24px' }} />
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.55rem', fontWeight: 200, letterSpacing: '0.15em', color: 'rgba(255,255,255,0.2)', textTransform: 'uppercase' }}>
            © 2024 AETERNA LUXURY. ALL RIGHTS RESERVED.
          </div>
          <div className="flex items-center gap-3 flex-wrap justify-center">
            {['VISA', 'MC', 'AMEX', 'PAYPAL', 'APPLE PAY', 'GPAY'].map(p => (
              <span key={p} style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.5rem', fontWeight: 300, letterSpacing: '0.1em', color: 'rgba(255,255,255,0.2)', padding: '3px 8px', border: '1px solid rgba(255,255,255,0.1)' }}>
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
