import React from 'react';

const Footer = () => {
  return (
    <footer style={{ backgroundColor: 'var(--color-bg)', padding: '4rem 0 2rem', borderTop: '1px solid var(--color-border)' }}>
      <div className="container">
        <div className="grid grid-cols-4" style={{ marginBottom: '3rem' }}>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="logo">
              <span className="logo-icon">✨</span>
              <span className="logo-text">Stack<span className="text-gradient">ora</span></span>
            </div>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
              Premium editing assets and prompt packs without the premium price tag.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <h4 style={{ color: 'var(--color-text)' }}>Products</h4>
            <a href="#" style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>Editing Packs</a>
            <a href="#" style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>Prompt Packs</a>
            <a href="#" style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>Bundles</a>
            <a href="#" style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>Free Assets</a>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <h4 style={{ color: 'var(--color-text)' }}>Company</h4>
            <a href="#" style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>About Us</a>
            <a href="#" style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>Contact</a>
            <a href="#" style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>Privacy Policy</a>
            <a href="#" style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>Terms of Service</a>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <h4 style={{ color: 'var(--color-text)' }}>Subscribe</h4>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>Get the latest updates and freebies delivered to your inbox.</p>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <input type="email" placeholder="Email" style={{ width: '100%', padding: '0.5rem 1rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)', background: 'var(--color-bg)', color: 'var(--color-text)' }} />
              <button className="btn btn-primary" style={{ padding: '0.5rem 1rem' }}>Go</button>
            </div>
          </div>

        </div>

        <div style={{ textAlign: 'center', paddingTop: '2rem', borderTop: '1px solid var(--color-border)', color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>
          &copy; {new Date().getFullYear()} Stackora. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
