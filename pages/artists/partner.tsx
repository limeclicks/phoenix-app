import React from 'react';
import ArtistLayout from '../../components/Artists/layout/ArtistLayout';
import Partner from '../../components/Artists/Partner.tsx';

const PartnerInfo = () => {
  return (
    <ArtistLayout step={3} page='partner'>
      <Partner />
    </ArtistLayout>
  )
};

export default PartnerInfo;