import React from 'react';
import ArtistLayout from '../../../components/Artists/layout/ArtistLayout';
import Music from '../../../components/Artists/music';

const ArtistMusic = () => {
  return (
    <ArtistLayout step={5} page='music'>
      <Music />
    </ArtistLayout>
  )
};

export default ArtistMusic;
