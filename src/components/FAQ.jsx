import React, { useState } from 'react';

const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div style={{ borderBottom: '1px solid var(--color-border)', padding: '1.5rem 0' }}>
      <button 
        onClick={() => setIsOpen(!isOpen)} 
        style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--color-text)', fontSize: '1.1rem', fontWeight: '600', textAlign: 'left' }}
      >
        {question}
        <span style={{ transform: isOpen ? 'rotate(45deg)' : 'rotate(0)', transition: 'transform var(--transition-fast)', fontSize: '1.5rem' }}>+</span>
      </button>
      <div style={{ maxHeight: isOpen ? '200px' : '0', overflow: 'hidden', transition: 'max-height var(--transition-normal)', opacity: isOpen ? 1 : 0 }}>
        <p style={{ color: 'var(--color-text-muted)', paddingTop: '1rem' }}>{answer}</p>
      </div>
    </div>
  );
};

const FAQ = () => {
  const faqs = [
    { q: "Are the assets royalty-free?", a: "Yes, all assets downloaded from our platform are 100% royalty-free. You can use them in personal and commercial projects without attribution." },
    { q: "Can I cancel my subscription anytime?", a: "Absolutely. You can manage your subscription from your dashboard and cancel at any time. You'll keep access until the end of your billing cycle." },
    { q: "What software do the assets work with?", a: "Our assets are designed to work universally. Overlays and transitions work with Premiere Pro, Final Cut Pro, DaVinci Resolve, and After Effects. Prompts work with any AI tool." },
    { q: "Do you offer refunds?", a: "Due to the digital nature of our products, we generally do not offer refunds. However, if you experience technical issues, our support team will help you resolve them." }
  ];

  return (
    <section className="section" id="faq" style={{ padding: '6rem 0', backgroundColor: 'var(--color-bg-secondary)' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        <h2 style={{ fontSize: '2.5rem', textAlign: 'center', marginBottom: '3rem' }}>Frequently Asked <span className="text-gradient">Questions</span></h2>
        
        <div className="glass-panel" style={{ padding: '1rem 3rem' }}>
          {faqs.map((faq, index) => (
            <FAQItem key={index} question={faq.q} answer={faq.a} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
