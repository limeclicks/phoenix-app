import React from 'react';
import ArtistLayout from '../../../../components/Artists/layout/ArtistLayout';
import Tracks from '../../../../components/Artists/music/Tracks';
import BulkUpload from '../../../../components/Artists/music/BulkUpload';

const ArtistTracks = () => {
  return (
    <ArtistLayout step={3} page='music'>
      <BulkUpload />
    </ArtistLayout>
  )
};

export default ArtistTracks;