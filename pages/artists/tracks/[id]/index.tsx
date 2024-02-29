import React from 'react';
import ArtistLayout from '../../../../components/Artists/layout/ArtistLayout';
import Tracks from '../../../../components/Artists/music/Tracks';

const ArtistTracks = () => {
  return (
    <ArtistLayout step={3} page='music'>
      <Tracks />
    </ArtistLayout>
  )
};

export default ArtistTracks;