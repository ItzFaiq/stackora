import React from 'react';

const Membership = () => {
  return (
    <section className="section" id="pricing" style={{ padding: '8rem 0', backgroundColor: 'var(--color-bg-secondary)', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: '0', left: '50%', transform: 'translateX(-50%)', width: '1000px', height: '1px', background: 'linear-gradient(90deg, transparent, var(--color-primary), transparent)' }}></div>
      
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '3rem' }}>Stackora Pro <span className="text-gradient">Membership</span></h2>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '1.2rem', maxWidth: '600px', margin: '1rem auto 0' }}>
            Get unlimited access to every single asset and prompt pack on the platform.
          </p>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap' }}>
          
          {/* Monthly Plan */}
          <div className="glass-panel" style={{ flex: '1', maxWidth: '400px', padding: '3rem', display: 'flex', flexDirection: 'column' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Monthly</h3>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem', marginBottom: '2rem' }}>
              <span style={{ fontSize: '3rem', fontWeight: '800' }}>$12</span>
              <span style={{ color: 'var(--color-text-muted)' }}>/mo</span>
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 3rem 0', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {['Unlimited downloads', 'Access to all editing assets', 'Access to all prompt packs', 'Cancel anytime'].map((feature, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  {feature}
                </li>
              ))}
            </ul>
            <button className="btn btn-secondary" style={{ width: '100%', marginTop: 'auto' }}>Subscribe Monthly</button>
          </div>

          {/* Annual Plan */}
          <div className="glass-panel" style={{ flex: '1', maxWidth: '400px', padding: '3rem', display: 'flex', flexDirection: 'column', border: '2px solid var(--color-primary)', position: 'relative', transform: 'scale(1.05)', zIndex: 1 }}>
            <div style={{ position: 'absolute', top: '-14px', left: '50%', transform: 'translateX(-50%)', background: 'var(--color-primary)', color: 'white', padding: '0.25rem 1rem', borderRadius: '100px', fontSize: '0.875rem', fontWeight: 'bold' }}>
              MOST POPULAR - SAVE 31%
            </div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Annual</h3>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem', marginBottom: '2rem' }}>
              <span style={{ fontSize: '3rem', fontWeight: '800' }}>$99</span>
              <span style={{ color: 'var(--color-text-muted)' }}>/yr</span>
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 3rem 0', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {['Everything in Monthly', 'Member-exclusive content', 'Early access to new releases', 'Priority support'].map((feature, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  {feature}
                </li>
              ))}
            </ul>
            <button className="btn btn-primary" style={{ width: '100%', marginTop: 'auto' }}>Subscribe Annually</button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Membership;
