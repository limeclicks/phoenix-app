import React from 'react';
import ArtistLayout from '../../components/Artists/layout/ArtistLayout';
import ArtistFaqs from '../../components/Artists/ArtistFaqs';

const Faqs = () => {
  return (
    <ArtistLayout step={4} page='faqs'>
      <ArtistFaqs />
    </ArtistLayout>
  )
};

export default Faqs;