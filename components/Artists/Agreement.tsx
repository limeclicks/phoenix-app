import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../store';
import { Button, message } from 'antd';
import { fetchSignedAgreement } from '../../store/services/artist';
import { FileDoneOutlined } from '@ant-design/icons';

const Agreement = () => {
  const user = useSelector((state: RootState) => state.auth.user);
  const [loading, setLoading] = useState(false);

  const handleDownload = async () => {
    setLoading(true);
    try {
      const result = await fetchSignedAgreement();
      debugger
      window.open(result, '_blank');
    } catch (err) {
      message.error('Failed to download agreement. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100%',
        textAlign: 'center',
      }}
    >
      <h2>Download Your Agreement</h2>
      <br />
      <Button
        className="download-pdf-button"
        onClick={handleDownload}
        size="large"
        type="primary"
        icon={<FileDoneOutlined />}
        loading={loading}
        style={{ width: '350px', height: '50px' }}
      >
        Download
      </Button>
    </div>
  );
};

export default Agreement;