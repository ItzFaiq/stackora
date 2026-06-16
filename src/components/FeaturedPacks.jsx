import React from 'react';
import ProductCard from './ProductCard';

const FeaturedPacks = () => {
  const packs = [
    { title: "Cinematic Transition Pack", category: "Transitions", price: "$8.00", color: "linear-gradient(45deg, #FF3366, #FF9933)" },
    { title: "Creator SFX Pack", category: "Sound Effects", price: "$5.00", color: "linear-gradient(45deg, #33CCFF, #3366FF)" },
    { title: "Viral Shorts Prompt Pack", category: "Prompts", price: "$10.00", color: "linear-gradient(45deg, #7000FF, #CC00FF)" },
    { title: "Film Burn Overlays", category: "Overlays", price: "$6.00", color: "linear-gradient(45deg, #FFCC00, #FF6600)" }
  ];

  return (
    <section className="section" id="packs" style={{ padding: '6rem 0' }}>
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem' }}>
          <div>
            <h2 style={{ fontSize: '2.5rem' }}>Featured <span className="text-gradient">Packs</span></h2>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '1.1rem' }}>Top-rated editing assets for your next project.</p>
          </div>
          <button className="btn btn-secondary">View All Packs</button>
        </div>
        
        <div className="grid grid-cols-4">
          {packs.map((pack, index) => (
            <ProductCard 
              key={index}
              title={pack.title}
              category={pack.category}
              price={pack.price}
              imageColor={pack.color}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedPacks;
