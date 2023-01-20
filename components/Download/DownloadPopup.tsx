import { Modal } from 'antd';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../store';
import { setPopupStatus } from '../../store/downloadSlice';


const DownloadPopup = () => {
  const dispatch = useDispatch<AppDispatch>()
  const { popup, track } = useSelector((state: RootState) => state.download);
  const handleCancel = () => {
    dispatch(setPopupStatus(false))
  };

  return (
    <Modal title={`Download Track #${track?.id}`} open={popup} footer={false} onCancel={handleCancel}  >
      
    </Modal>
  )
}

export default DownloadPopup