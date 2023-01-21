import { Col, Modal, Row, Button } from 'antd';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../store';
import { setPopupStatus } from '../../store/downloadSlice';
import TrackPlay from '../Tracks/TrackPlay';
import ShareButtons from '../General/ShareButtons';

const DownloadPopup = () => {
  const dispatch = useDispatch<AppDispatch>()
  const { popup, track } = useSelector((state: RootState) => state.download);
  const handleCancel = () => {
    dispatch(setPopupStatus(false))
  };

  return (
    <Modal className='download-modal-pop-up' title={`Download Track #${track?.id}`} open={popup} footer={false} onCancel={handleCancel}  >
      <Row>
        <Col className='download-track-play' span={12} >
          <TrackPlay music={track} />
        </Col>
        <Col span={12} style={{ textAlign: 'right' }} >
          <Button type='primary' className='mb-3' >Download MP3</Button>
          <Button type='primary' >Download Wav</Button>
        </Col>
      </Row>
    </Modal>
  )
}

export default DownloadPopup