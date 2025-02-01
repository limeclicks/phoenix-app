import React from 'react';
import ArtistLayout from '../../components/Artists/layout/ArtistLayout';
import ArtistFaqs from '../../components/Artists/ArtistFaqs';
import PayIframe from '../../components/Artists/profile/PayIframe';

const Payment = () => {
  return (
    <ArtistLayout step={2} page='payment'>
      <PayIframe />
    </ArtistLayout>
  )
};

export default Payment;