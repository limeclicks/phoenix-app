import React from 'react';
import ArtistLayout from '../../../../components/Artists/layout/ArtistLayout';
import { Divider } from 'antd';
import BulkUpload from '../../../../components/Artists/music/BulkUploader';
import { useRouter } from 'next/router';

const ArtistTracks = () => {
  const router = useRouter();
  const { id } = router.query; // Extract 'id' from the router

  // Type narrowing
  if (typeof id !== 'string') {
    return <div>Loading...</div>;
  }

  return (
    <ArtistLayout step={3} page='music'>
      <div className='mb-2 mt-4'>
        <h1>Bulk Upload</h1>
        <Divider />
        <BulkUpload albumId={id} />
      </div>
    </ArtistLayout>
  );
};

export default ArtistTracks;
