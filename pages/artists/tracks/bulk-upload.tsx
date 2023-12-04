import React from 'react';
import ArtistLayout from '../../../components/Artists/layout/ArtistLayout';
import BulkUploadTable from '../../../components/Artists/music/BulkUploadTable';

const BulkUpload = () => {
  return (
    <ArtistLayout step={3} page='music'>
      <BulkUploadTable />
    </ArtistLayout>
  )
};

export default BulkUpload;