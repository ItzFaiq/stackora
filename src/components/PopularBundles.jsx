import React from 'react';
import ProductCard from './ProductCard';

const PopularBundles = () => {
  const bundles = [
    { title: "YouTube Creator Bundle", category: "Bundle", price: "$25.00", color: "linear-gradient(45deg, #FF0000, #990000)" },
    { title: "Ultimate Video Editor Bundle", category: "Bundle", price: "$30.00", color: "linear-gradient(45deg, #00FFCC, #006699)" },
    { title: "Short-Form Mastery Bundle", category: "Bundle", price: "$20.00", color: "linear-gradient(45deg, #FF00CC, #6600CC)" }
  ];

  return (
    <section className="section" id="bundles" style={{ padding: '6rem 0', backgroundColor: 'var(--color-bg-secondary)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '2.5rem' }}>Popular <span className="text-gradient">Bundles</span></h2>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>
            Save up to 40% when you buy our curated bundles. Everything you need in one package.
          </p>
        </div>
        
        <div className="grid grid-cols-3">
          {bundles.map((bundle, index) => (
            <ProductCard 
              key={index}
              title={bundle.title}
              category={bundle.category}
              price={bundle.price}
              imageColor={bundle.color}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularBundles;
