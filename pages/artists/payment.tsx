import React from 'react';
import ArtistLayout from '../../components/Artists/layout/ArtistLayout';
import ArtistFaqs from '../../components/Artists/ArtistFaqs';
import PayIframe from '../../components/Artists/profile/PayIframe';

const Faqs = () => {
  return (
    <ArtistLayout step={4} page='faqs'>
      <PayIframe />
    </ArtistLayout>
  )
};

export default Faqs;