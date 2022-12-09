import React from 'react'

interface IArtistProps {
  artist: string;
  performedBy: string;
}

const ArtistName = ({ artist, performedBy }: IArtistProps) => {
  return (
    <p>
      <a className='playArtist'>{artist}</a>
    </p>
  )
}

export default ArtistName