import React from 'react';

const Freebies = () => {
  return (
    <section className="section" id="freebies" style={{ padding: '6rem 0', position: 'relative' }}>
      <div className="container">
        <div className="glass-panel" style={{ padding: '4rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '3rem', position: 'relative', overflow: 'hidden' }}>
          
          <div style={{ position: 'absolute', top: '-50%', right: '-10%', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(37, 99, 235, 0.1) 0%, transparent 70%)', zIndex: 0 }}></div>

          <div style={{ flex: '1', minWidth: '300px', position: 'relative', zIndex: 1 }}>
            <div className="badge" style={{ marginBottom: '1rem' }}>🎁 Free Assets</div>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Download our <span style={{ color: 'var(--color-accent)' }}>Starter Pack</span></h2>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '1.1rem', marginBottom: '2rem' }}>
              Get a taste of our premium quality. Download 5 cinematic transitions, 10 SFX, and a mini YouTube prompt pack absolutely free.
            </p>
            <form style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <input 
                type="email" 
                placeholder="Enter your email" 
                style={{ flex: '1', minWidth: '200px', padding: '1rem 1.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', background: 'var(--color-bg)', color: 'var(--color-text)', fontSize: '1rem' }} 
              />
              <button type="submit" className="btn btn-accent">Get Free Pack</button>
            </form>
            <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginTop: '1rem' }}>By signing up, you agree to receive updates. No spam, ever.</p>
          </div>

          <div style={{ flex: '1', minWidth: '300px', position: 'relative', zIndex: 1, display: 'flex', justifyContent: 'center' }}>
            <div style={{ width: '100%', maxWidth: '400px', height: '300px', background: 'linear-gradient(135deg, rgba(37, 99, 235, 0.1), rgba(37, 99, 235, 0.05))', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 20px 40px rgba(37, 99, 235, 0.1)' }}>
              <span style={{ fontSize: '4rem' }}>📦</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Freebies;
