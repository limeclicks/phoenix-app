import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Button, Modal, notification } from 'antd';
import { RootState, AppDispatch } from '../../store';
import { exportPartner } from '../../store/services/playlist';
import { FaExternalLinkAlt } from 'react-icons/fa';

const AUTHORIZED_EMAILS = [
  'matt@flowplay.com',
  // Add more authorized emails here as needed
];

const ExportPartner = () => {
  const { current } = useSelector((state: RootState) => state.playList);
  const { user } = useSelector((state: RootState) => state.auth);
  const [isExporting, setIsExporting] = useState(false);
  const dispatch = useDispatch<AppDispatch>();

  const isAuthorized = user?.email && AUTHORIZED_EMAILS.includes(user.email);

  const handleExport = async () => {
    Modal.confirm({
      title: 'Confirm Export',
      content: 'Once confirmed, this playlist will be updated on partner end.',
      onOk: async () => {
        setIsExporting(true);
        try {
          await dispatch(exportPartner({ id: current._id })).unwrap();
          notification.success({
            message: 'Publish Enqueued',
            description: 'Your playlist has been queued for publishing and will be updated shortly.',
            duration: 4.5
          });
        } catch (error) {
          console.error('Error exporting playlist:', error);
          notification.error({
            message: 'Error Exporting',
            description: 'An error occurred while exporting the playlist.',
            duration: 4.5
          });
        } finally {
          setIsExporting(false);
        }
      }
    });
  };

  if (!isAuthorized) {
    return null;
  }

  return (
    <>
      <Button
        className='btn btn-primary btn-theme-color'
        size='large'
        style={{ borderRadius: '20px', padding: '20px' }}
        onClick={handleExport}
        loading={isExporting}
      >
        <FaExternalLinkAlt /> Publish To Partner
      </Button>
    </>
  );
};

export default ExportPartner;
