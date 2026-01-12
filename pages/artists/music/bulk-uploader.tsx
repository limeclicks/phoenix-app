import React from 'react';
import ArtistLayout from '../../../components/Artists/layout/ArtistLayout';
import BulkWavUploader from '../../../components/Artists/music/BulkWavUploader';

const BulkUploaderPage = () => {
  return (
    <ArtistLayout step={5} page='music'>
      <BulkWavUploader />
    </ArtistLayout>
  );
};

export default BulkUploaderPage;
