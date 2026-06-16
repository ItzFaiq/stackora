import React from 'react';

const Testimonials = () => {
  const testimonials = [
    { name: "Alex V.", role: "Tech YouTuber", text: "The cinematic LUTs saved me hours of color grading. Best $10 I've ever spent on my channel." },
    { name: "Sarah J.", role: "TikTok Creator", text: "The viral shorts prompt pack is insane. My views doubled in two weeks just by using better hooks." },
    { name: "Mike T.", role: "Freelance Editor", text: "Stackora Pro membership is a no-brainer. I use the SFX and transitions on every client project now." }
  ];

  return (
    <section className="section" id="testimonials" style={{ padding: '6rem 0' }}>
      <div className="container">
        <h2 style={{ fontSize: '2.5rem', textAlign: 'center', marginBottom: '4rem' }}>Loved by <span className="text-gradient">Creators</span></h2>
        
        <div className="grid grid-cols-3">
          {testimonials.map((t, index) => (
            <div key={index} className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', gap: '0.25rem', color: '#FFD700' }}>
                {/* 5 stars */}
                {[1,2,3,4,5].map(star => (
                  <svg key={star} width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                ))}
              </div>
              <p style={{ fontSize: '1.1rem', fontStyle: 'italic', flex: 1 }}>"{t.text}"</p>
              <div>
                <h4 style={{ margin: 0 }}>{t.name}</h4>
                <span style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>{t.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
