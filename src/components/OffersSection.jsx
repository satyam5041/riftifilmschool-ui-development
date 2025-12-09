// OffersSection.jsx
import React from 'react';
import SpecialOffer from './SpecialOffer';

const offerData = [
  {
    title: 'Tasty Thursdays',
    discount: '20%',
    image: '/images/f1.png', // use public folder or external link
  },
  {
    title: 'Pizza Days',
    discount: '15%',
    image: '/images/f2.png',
  }
];

const OffersSection = () => {
  return (
    <div className="offers-section">
      {offerData.map((offer, index) => (
        <SpecialOffer
          key={index}
          title={offer.title}
          discount={offer.discount}
          image={offer.image}
        />
      ))}
    </div>
  );
};

export default OffersSection;
